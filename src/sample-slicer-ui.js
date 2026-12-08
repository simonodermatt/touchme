import {
  downmixToMono,
  sliceChannels,
  findNearestZeroCrossing,
  applyFadesToChannels,
  normalizeChannels,
  encodeWav16BitPcm,
  createZipStore,
  sanitizeFilename
} from './wav-zip.js';
import { analyzeAudio } from './audio-analyzer.js';
import {
  prepareSliceChannelsForLiveSend,
  generateCalibrationTone,
  findPreferredEp133Output,
  findNonEp133Output,
  isDefaultOutputEp133,
  getNextUnsentSliceIndex
} from './usb-audio-core.js';
import { t, onLanguageChange } from './i18n.js';

const CANVAS_MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

export function initSampleSlicer() {
  // Getrennte Audio-Kontexte: Vorhören (Standard/Lautsprecher) vs. USB-Live-Send (EP-133)
  let previewAudioCtx = null;
  let usbSendAudioCtx = null;
  let loadedBuffer = null; // AudioBuffer
  let monoOverview = null; // Float32Array (für Analyse & Wellenform)
  let fileBaseName = 'sample';

  // Auswahl & Ansicht (in Sekunden)
  let selStart = 0;
  let selEnd = 0;
  let zoom = 1; // 1 .. 64
  let viewStart = 0; // Sekunden

  // Analyse-Ergebnisse
  let detectedSlices = [];
  let activeSliceId = null;

  // Playback-Zustand (Vorhören)
  let activeSource = null;
  let isPlaying = false;
  let playStartTimeCtx = 0;
  let playOffsetSec = 0;
  let playEndSec = 0;
  let playLoop = false;
  let rafId = null;
  let previewJobToken = 0;

  // Mikrofon-Aufnahme-Zustand
  let mediaRecorder = null;
  let micStream = null;
  let micAnalyser = null;
  let micRafId = null;
  let micTimerId = null;
  let recStartMs = 0;
  let recChunks = [];
  let isRecording = false;

  // Status-Zustand für Live-Übersetzung
  let statusState = { key: 'slicer.statusIdle', params: {}, isError: false };

  // Audio-Output-Routing (getrennt für Vorhören vs. EP-133 USB-Live-Send)
  const usbSinkSupported =
    typeof AudioContext !== 'undefined' && typeof AudioContext.prototype.setSinkId === 'function';
  let previewSelectedSinkId = '';
  let previewSinkUserLocked = false;
  let previewSystemDefaultIsEp133 = false;
  let previewAlternativeDevice = null;

  let usbCountdownSec = 3;
  let usbSelectedSinkId = '';
  let usbDetectedEp133Id = null;
  let usbLivePhase = 'idle'; // 'idle' | 'countdown' | 'sending' | 'done' | 'cancelled'
  let usbLiveMode = 'selection'; // 'selection' | 'kit' | 'testtone'
  let usbCountdownRafId = null;
  let usbCountdownResolve = null;
  let usbPlayRafId = null;
  let usbActiveSource = null;
  let usbJobToken = 0;
  let usbLastDoneDuration = 0;
  const usbSentSlices = new Set(); // Indizes 0..detectedSlices.length-1
  let kitSliceIndex = 0;
  let kitShowAllDoneBanner = false;

  // Canvas-Interaktion (Single-Pointer + 2-Finger Pinch-to-Zoom)
  const activePointers = new Map(); // pointerId -> { x, y, pointerType }
  let draggingHandle = null; // 'start' | 'end' | 'pan' | 'pinch' | null
  let panAnchorX = 0;
  let panAnchorViewStart = 0;
  let pinchStartDist = 1;
  let pinchStartZoom = 1;
  let pinchAnchorTime = 0;
  let preTouchSelection = null; // { start, end, ts } für sauberen Übergang zu 2-Finger-Pinch

  // DOM-Referenzen
  const el = {
    dropZone: document.getElementById('slicer-dropzone'),
    fileInput: document.getElementById('slicer-file-input'),
    btnPickFile: document.getElementById('btn-pick-file'),
    btnRecord: document.getElementById('btn-record'),
    recIndicator: document.getElementById('rec-indicator'),
    recTimer: document.getElementById('rec-timer'),
    recMeterBar: document.getElementById('rec-meter-bar'),
    slicerStatus: document.getElementById('slicer-status'),

    // Datei-Infos
    infoSampleRate: document.getElementById('info-samplerate'),
    infoChannels: document.getElementById('info-channels'),
    infoTotalDur: document.getElementById('info-total-dur'),
    infoSelDur: document.getElementById('info-sel-dur'),
    ep133LimitWarn: document.getElementById('ep133-limit-warn'),

    // Wellenform & Transport
    canvasWrap: document.getElementById('waveform-wrap'),
    canvas: document.getElementById('waveform-canvas'),
    panRange: document.getElementById('waveform-pan'),
    btnZoomIn: document.getElementById('btn-zoom-in'),
    btnZoomOut: document.getElementById('btn-zoom-out'),
    btnZoomReset: document.getElementById('btn-zoom-reset'),
    zoomReadout: document.getElementById('zoom-readout'),

    btnPlaySel: document.getElementById('btn-play-sel'),
    btnPlayAll: document.getElementById('btn-play-all'),
    btnLoop: document.getElementById('btn-loop'),
    btnStopPlay: document.getElementById('btn-stop-play'),
    previewSinkRow: document.getElementById('preview-sink-row'),
    previewOutputBadge: document.getElementById('preview-output-badge'),
    selectPreviewOutput: document.getElementById('select-preview-output'),
    btnPreviewRefreshOutputs: document.getElementById('btn-preview-refresh-outputs'),
    previewEp133Warn: document.getElementById('preview-ep133-warn'),
    btnPreviewSwitchNonEp: document.getElementById('btn-preview-switch-non-ep'),

    // Analyse
    btnModeOneshot: document.getElementById('btn-mode-oneshot'),
    btnModePhrase: document.getElementById('btn-mode-phrase'),
    inputMaxSlices: document.getElementById('input-max-slices'),
    maxSlicesReadout: document.getElementById('max-slices-readout'),
    inputSensitivity: document.getElementById('input-sensitivity'),
    sensitivityReadout: document.getElementById('sensitivity-readout'),
    chkZeroSnap: document.getElementById('chk-zero-snap'),
    btnAnalyze: document.getElementById('btn-analyze'),
    slicesList: document.getElementById('slices-list'),
    slicesCountBadge: document.getElementById('slices-count-badge'),

    // Fein-Zuschnitt & Export
    inputStartSec: document.getElementById('input-start-sec'),
    inputEndSec: document.getElementById('input-end-sec'),
    inputFadeIn: document.getElementById('input-fade-in'),
    inputFadeOut: document.getElementById('input-fade-out'),
    chkNormalize: document.getElementById('chk-normalize'),
    chkMono: document.getElementById('chk-mono'),
    selectExportSr: document.getElementById('select-export-sr'),
    btnExportWav: document.getElementById('btn-export-wav'),
    btnExportZip: document.getElementById('btn-export-zip'),

    // EP-133 USB-Audio Live-Send
    usbCountdownGroup: document.getElementById('usb-countdown-group'),
    usbSinkRow: document.getElementById('usb-sink-row'),
    usbOutputBadge: document.getElementById('usb-output-badge'),
    selectUsbOutput: document.getElementById('select-usb-output'),
    btnUsbRefreshOutputs: document.getElementById('btn-usb-refresh-outputs'),
    usbSinkFallback: document.getElementById('usb-sink-fallback'),
    usbLiveDisplay: document.getElementById('usb-live-display'),
    usbLiveStatus: document.getElementById('usb-live-status'),
    usbLiveCounter: document.getElementById('usb-live-counter'),
    usbProgressBar: document.getElementById('usb-progress-bar'),
    btnUsbStop: document.getElementById('btn-usb-stop'),
    btnUsbSendSel: document.getElementById('btn-usb-send-sel'),
    btnUsbTestTone: document.getElementById('btn-usb-test-tone'),
    usbKitProgress: document.getElementById('usb-kit-progress'),
    btnUsbKitPrev: document.getElementById('btn-usb-kit-prev'),
    usbKitCurrent: document.getElementById('usb-kit-current'),
    btnUsbKitNext: document.getElementById('btn-usb-kit-next'),
    btnUsbKitSendNext: document.getElementById('btn-usb-kit-send-next'),
    btnUsbKitReset: document.getElementById('btn-usb-kit-reset')
  };

  let analysisMode = 'oneshot';

  function createAudioContextInstance() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    return new Ctx();
  }

  function getPreviewAudioContext({ autoResume = true } = {}) {
    if (!previewAudioCtx || previewAudioCtx.state === 'closed') {
      previewAudioCtx = createAudioContextInstance();
    }
    if (autoResume && previewAudioCtx.state === 'suspended') {
      previewAudioCtx.resume().catch(() => {});
    }
    return previewAudioCtx;
  }

  function getUsbSendAudioContext({ autoResume = true } = {}) {
    if (!usbSendAudioCtx || usbSendAudioCtx.state === 'closed') {
      usbSendAudioCtx = createAudioContextInstance();
    }
    if (autoResume && usbSendAudioCtx.state === 'suspended') {
      usbSendAudioCtx.resume().catch(() => {});
    }
    return usbSendAudioCtx;
  }

  function formatSec(sec) {
    if (!Number.isFinite(sec)) return '0.000 s';
    if (sec >= 60) {
      const m = Math.floor(sec / 60);
      const s = (sec % 60).toFixed(2).padStart(5, '0');
      return `${m}:${s}`;
    }
    return `${sec.toFixed(3)} s`;
  }

  function renderStatus() {
    let resolvedParams = statusState.params;
    if (statusState.params && statusState.params.modeKey) {
      resolvedParams = {
        ...statusState.params,
        mode: t(statusState.params.modeKey)
      };
    }
    el.slicerStatus.textContent = t(statusState.key, resolvedParams);
    el.slicerStatus.classList.toggle('is-error', statusState.isError);
  }

  function setStatus(key, params = {}, isError = false) {
    statusState = { key, params, isError };
    renderStatus();
  }

  function renderChannelInfo() {
    if (!loadedBuffer) {
      el.infoChannels.textContent = '—';
      return;
    }
    el.infoChannels.textContent =
      loadedBuffer.numberOfChannels === 1
        ? t('slicer.channelsMono')
        : t('slicer.channelsMulti', { count: loadedBuffer.numberOfChannels });
  }

  function renderRecordButton() {
    el.btnRecord.textContent = isRecording ? t('slicer.btnStopRecord') : t('slicer.btnRecord');
    el.btnRecord.classList.toggle('btn-signal', isRecording);
    el.btnRecord.classList.toggle('btn-well', !isRecording);
  }

  function renderLoopButton() {
    el.btnLoop.setAttribute('aria-pressed', playLoop ? 'true' : 'false');
    el.btnLoop.textContent = playLoop ? t('slicer.btnLoopOn') : t('slicer.btnLoopOff');
    el.btnLoop.classList.toggle('btn-ink', playLoop);
    el.btnLoop.classList.toggle('btn-well', !playLoop);
  }

  // AudioBuffer in den Slicer laden
  function loadAudioBuffer(buffer, name) {
    stopPlayback();
    cancelUsbLiveSend({ silentReset: true });
    loadedBuffer = buffer;
    fileBaseName = sanitizeFilename(name, 'sample');

    const channels = [];
    for (let c = 0; c < buffer.numberOfChannels; c += 1) {
      channels.push(buffer.getChannelData(c));
    }
    monoOverview = downmixToMono(channels);

    selStart = 0;
    selEnd = buffer.duration;
    zoom = 1;
    viewStart = 0;
    detectedSlices = [];
    activeSliceId = null;
    usbSentSlices.clear();
    kitSliceIndex = 0;
    kitShowAllDoneBanner = false;

    el.infoSampleRate.textContent = `${buffer.sampleRate} Hz`;
    renderChannelInfo();
    el.infoTotalDur.textContent = formatSec(buffer.duration);

    enableControls(true);
    syncSelectionUI();
    updatePanSlider();
    renderSlicesList();
    renderKitAssistant();
    drawWaveform();
    setStatus('slicer.statusLoaded', { name: fileBaseName, duration: formatSec(buffer.duration) });
  }

  function enableControls(enabled) {
    const controls = [
      el.btnZoomIn, el.btnZoomOut, el.btnZoomReset,
      el.btnPlaySel, el.btnPlayAll, el.btnLoop, el.btnStopPlay,
      el.btnAnalyze, el.inputStartSec, el.inputEndSec,
      el.btnExportWav, el.panRange
    ];
    for (const c of controls) {
      c.disabled = !enabled;
    }
    el.btnExportZip.disabled = !enabled || detectedSlices.length === 0;
    updateUsbButtonsState();
  }

  async function handleFile(file) {
    if (!file) return;
    stopPlayback();
    cancelUsbLiveSend({ silentReset: true });
    setStatus('slicer.statusDecoding', { name: file.name });
    try {
      const ctx = getPreviewAudioContext();
      const arrayBuf = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuf);
      loadAudioBuffer(decoded, file.name);
    } catch (err) {
      setStatus(
        'slicer.statusLoadError',
        { error: err.message || t('slicer.errorUnsupportedFormat') },
        true
      );
    }
  }

  // Mikrofon / Line-In Aufnahme
  async function toggleRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      stopRecording();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus('slicer.statusMicUnsupported', {}, true);
      return;
    }

    try {
      stopPlayback();
      cancelUsbLiveSend({ silentReset: true });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stopPlayback();
      cancelUsbLiveSend({ silentReset: true });
      micStream = stream;
      recChunks = [];

      const ctx = getPreviewAudioContext();
      const source = ctx.createMediaStreamSource(stream);
      micAnalyser = ctx.createAnalyser();
      micAnalyser.fftSize = 256;
      source.connect(micAnalyser);

      const mimeOptions = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const mimeType = mimeOptions.find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
      mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recChunks.push(ev.data);
      };

      mediaRecorder.onstop = async () => {
        const mimeUsed = mediaRecorder ? mediaRecorder.mimeType : 'audio/webm';
        cleanupMic();
        if (recChunks.length === 0) return;
        setStatus('slicer.statusProcessingRec');
        try {
          const blob = new Blob(recChunks, { type: mimeUsed || 'audio/webm' });
          const arr = await blob.arrayBuffer();
          const decoded = await getPreviewAudioContext().decodeAudioData(arr);
          const ts = new Date().toTimeString().slice(0, 8).replace(/:/g, '');
          loadAudioBuffer(decoded, `rec_${ts}`);
        } catch (err) {
          setStatus('slicer.statusRecDecodeError', { error: err.message || String(err) }, true);
        }
      };

      mediaRecorder.start();
      recStartMs = performance.now();
      isRecording = true;
      renderRecordButton();
      el.recIndicator.classList.remove('is-hidden');
      setStatus('slicer.statusRecording');

      const buf = new Uint8Array(micAnalyser.frequencyBinCount);
      const updateMeter = () => {
        if (!micAnalyser) return;
        micAnalyser.getByteTimeDomainData(buf);
        let peak = 0;
        for (let i = 0; i < buf.length; i += 1) {
          const v = Math.abs(buf[i] - 128) / 128;
          if (v > peak) peak = v;
        }
        el.recMeterBar.style.width = `${Math.min(100, Math.round(peak * 140))}%`;
        micRafId = requestAnimationFrame(updateMeter);
      };
      updateMeter();

      micTimerId = setInterval(() => {
        const elapsed = (performance.now() - recStartMs) / 1000;
        const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
        const secs = (elapsed % 60).toFixed(1).padStart(4, '0');
        el.recTimer.textContent = `${mins}:${secs}`;
      }, 100);
    } catch (err) {
      cleanupMic();
      setStatus('slicer.statusMicDenied', { error: err.message || String(err) }, true);
    }
  }

  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
    }
  }

  function cleanupMic() {
    cancelAnimationFrame(micRafId);
    clearInterval(micTimerId);
    micAnalyser = null;
    if (micStream) {
      for (const track of micStream.getTracks()) track.stop();
      micStream = null;
    }
    isRecording = false;
    renderRecordButton();
    el.recIndicator.classList.add('is-hidden');
    el.recMeterBar.style.width = '0%';
    el.recTimer.textContent = '00:00.0';
  }

  // Auswahl synchronisieren
  function syncSelectionUI() {
    if (!loadedBuffer) return;
    const dur = Math.max(0, selEnd - selStart);
    el.infoSelDur.textContent = formatSec(dur);
    el.inputStartSec.value = selStart.toFixed(3);
    el.inputEndSec.value = selEnd.toFixed(3);
    el.inputStartSec.max = loadedBuffer.duration.toFixed(3);
    el.inputEndSec.max = loadedBuffer.duration.toFixed(3);

    el.ep133LimitWarn.classList.toggle('is-hidden', dur <= 20);
  }

  function setSelection(startSec, endSec, snap = false) {
    if (!loadedBuffer) return;
    const dur = loadedBuffer.duration;
    let s = Math.max(0, Math.min(dur, startSec));
    let e = Math.max(0, Math.min(dur, endSec));
    if (e < s) [s, e] = [e, s];
    if (e - s < 0.01) {
      e = Math.min(dur, s + 0.01);
    }

    if (snap && monoOverview) {
      const sr = loadedBuffer.sampleRate;
      const win = Math.round(0.008 * sr);
      const snappedS = Math.max(0, Math.min(dur, findNearestZeroCrossing(monoOverview, Math.round(s * sr), win) / sr));
      const snappedE = Math.max(0, Math.min(dur, findNearestZeroCrossing(monoOverview, Math.round(e * sr), win) / sr));
      if (snappedE - snappedS >= 0.005) {
        s = snappedS;
        e = snappedE;
      }
    }

    selStart = s;
    selEnd = e;
    syncSelectionUI();
    drawWaveform();
  }

  // Zoom & Pan
  function getVisibleDuration() {
    if (!loadedBuffer || !Number.isFinite(loadedBuffer.duration) || loadedBuffer.duration <= 0) {
      return 1;
    }
    return Math.max(1e-6, loadedBuffer.duration / zoom);
  }

  function clampViewStart() {
    if (!loadedBuffer) {
      viewStart = 0;
      return;
    }
    const vis = getVisibleDuration();
    const maxStart = Math.max(0, loadedBuffer.duration - vis);
    viewStart = Math.max(0, Math.min(maxStart, viewStart));
  }

  function updatePanSlider() {
    if (!loadedBuffer || zoom <= 1) {
      el.panRange.value = '0';
      el.panRange.disabled = true;
      el.zoomReadout.textContent = `${zoom.toFixed(1).replace(/\.0$/, '')}×`;
      return;
    }
    const maxStart = Math.max(0.0001, loadedBuffer.duration - getVisibleDuration());
    el.panRange.disabled = false;
    el.panRange.value = String(Math.round((viewStart / maxStart) * 1000));
    el.zoomReadout.textContent = `${zoom.toFixed(1).replace(/\.0$/, '')}×`;
  }

  function applyZoom(newZoom, centerSec = null) {
    if (!loadedBuffer) return;
    const oldVis = getVisibleDuration();
    const anchor = centerSec !== null ? centerSec : viewStart + oldVis * 0.5;
    const rel = (anchor - viewStart) / oldVis;

    zoom = Math.max(1, Math.min(64, newZoom));
    const newVis = getVisibleDuration();
    viewStart = anchor - rel * newVis;
    clampViewStart();
    updatePanSlider();
    drawWaveform();
  }

  // Wellenform zeichnen (HiDPI)
  function drawWaveform(playheadSec = null) {
    const canvas = el.canvas;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const width = Math.round(rect.width * dpr);
    const height = Math.round(rect.height * dpr);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width;
    const h = rect.height;

    // Hintergrund (#E2E0D8 well)
    ctx.fillStyle = '#E2E0D8';
    ctx.fillRect(0, 0, w, h);

    // Mittellinie
    ctx.strokeStyle = 'rgba(23,23,23,0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    if (!loadedBuffer || !monoOverview) {
      ctx.fillStyle = '#5C5B57';
      ctx.font = `12px ${CANVAS_MONO_FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(t('slicer.canvasPlaceholder'), w / 2, h / 2 + 4);
      return;
    }

    const sr = loadedBuffer.sampleRate;
    const visDur = getVisibleDuration();
    const visEnd = viewStart + visDur;
    const timeToX = (timeSec) => ((timeSec - viewStart) / visDur) * w;

    // Erkannte Slices hinterlegen
    for (const s of detectedSlices) {
      const sx = timeToX(s.startTime);
      const ex = timeToX(s.endTime);
      if (ex < 0 || sx > w) continue;
      const isSelected = s.id === activeSliceId;
      ctx.fillStyle = isSelected ? 'rgba(255, 79, 23, 0.22)' : 'rgba(31, 157, 85, 0.14)';
      ctx.fillRect(sx, 0, Math.max(2, ex - sx), h);

      ctx.fillStyle = isSelected ? '#FF4F17' : '#1F9D55';
      ctx.font = `bold 10px ${CANVAS_MONO_FONT}`;
      ctx.textAlign = 'left';
      ctx.fillText(`#${s.id}`, Math.max(4, sx + 4), 34);
    }

    // Aktuelle Auswahl hervorheben
    const selX1 = timeToX(selStart);
    const selX2 = timeToX(selEnd);
    ctx.fillStyle = 'rgba(255, 79, 23, 0.12)';
    ctx.fillRect(selX1, 0, Math.max(1, selX2 - selX1), h);

    // Wellenform-Min/Max pro Pixelspalte (mit Platz für obere/untere Marker-Köpfe)
    const startIdx = Math.max(0, Math.floor(viewStart * sr));
    const endIdx = Math.min(monoOverview.length, Math.ceil(visEnd * sr));
    const samplesPerPx = (endIdx - startIdx) / w;
    const padTop = 24;
    const padBot = 20;
    const waveH = Math.max(24, h - padTop - padBot);

    ctx.fillStyle = '#171717';
    for (let x = 0; x < w; x += 1) {
      const i0 = Math.floor(startIdx + x * samplesPerPx);
      const i1 = Math.min(monoOverview.length, Math.max(i0 + 1, Math.floor(startIdx + (x + 1) * samplesPerPx)));
      let min = 1;
      let max = -1;
      const step = Math.max(1, Math.floor((i1 - i0) / 64));
      for (let i = i0; i < i1; i += step) {
        const v = monoOverview[i];
        if (v < min) min = v;
        if (v > max) max = v;
      }
      const yTop = (1 - max) * 0.5 * waveH + padTop;
      const yBot = (1 - min) * 0.5 * waveH + padTop;
      ctx.fillRect(x, yTop, 1, Math.max(1, yBot - yTop));
    }

    // Griffige Start- & End-Marker
    drawMarker(ctx, selX1, w, h, '#FF4F17', 'S');
    drawMarker(ctx, selX2, w, h, '#171717', 'E');

    // Playhead
    if (playheadSec !== null && playheadSec >= viewStart && playheadSec <= visEnd) {
      const px = timeToX(playheadSec);
      ctx.strokeStyle = '#1F9D55';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h);
      ctx.stroke();
    }
  }

  function drawMarker(ctx, x, w, h, color, label) {
    if (x < -20 || x > w + 20) return;

    // Vertikale Linie
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();

    // Oberer griffiger Marker-Kopf (Tab + Zeiger-Dreieck für Finger-Bedienung)
    const headHalfW = 12;
    const headRectH = 16;
    const triH = 7;
    const clampedHeadX = Math.max(headHalfW + 1, Math.min(w - headHalfW - 1, x));

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(clampedHeadX - headHalfW, 0);
    ctx.lineTo(clampedHeadX + headHalfW, 0);
    ctx.lineTo(clampedHeadX + headHalfW, headRectH);
    ctx.lineTo(clampedHeadX + 6, headRectH);
    ctx.lineTo(x, headRectH + triH);
    ctx.lineTo(clampedHeadX - 6, headRectH);
    ctx.lineTo(clampedHeadX - headHalfW, headRectH);
    ctx.closePath();
    ctx.fill();

    // Label im oberen Griff
    ctx.fillStyle = '#F5F4F0';
    ctx.font = `bold 11px ${CANVAS_MONO_FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(label, clampedHeadX, 12);

    // Unterer Anker-Kopf
    const botHalfW = 10;
    ctx.fillStyle = color;
    ctx.fillRect(clampedHeadX - botHalfW, h - 16, botHalfW * 2, 16);
    ctx.fillStyle = '#F5F4F0';
    ctx.font = `bold 10px ${CANVAS_MONO_FONT}`;
    ctx.fillText(label, clampedHeadX, h - 4);
  }

  // Pointer-Interaktion auf Canvas (Touch-Hitbox 28px / Maus 16px + 2-Finger Pinch-to-Zoom)
  function xToTime(clientX) {
    const rect = el.canvas.getBoundingClientRect();
    const rel = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    return viewStart + rel * getVisibleDuration();
  }

  function startPinchFromPointers() {
    const pts = Array.from(activePointers.values());
    if (pts.length < 2) return;
    if (preTouchSelection && performance.now() - preTouchSelection.ts < 350) {
      selStart = preTouchSelection.start;
      selEnd = preTouchSelection.end;
      syncSelectionUI();
      drawWaveform();
    }
    preTouchSelection = null;
    const [p1, p2] = pts;
    draggingHandle = 'pinch';
    pinchStartDist = Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y));
    pinchStartZoom = zoom;
    const midX = (p1.x + p2.x) * 0.5;
    pinchAnchorTime = xToTime(midX);
  }

  el.canvas.addEventListener('pointerdown', (ev) => {
    if (!loadedBuffer) return;

    activePointers.set(ev.pointerId, {
      x: ev.clientX,
      y: ev.clientY,
      pointerType: ev.pointerType
    });

    try {
      el.canvas.setPointerCapture(ev.pointerId);
    } catch {
      // Ignorieren falls Capture nicht verfügbar
    }

    // 2-Finger Pinch-to-Zoom starten
    if (activePointers.size === 2) {
      startPinchFromPointers();
      return;
    }

    if (activePointers.size > 2) {
      return;
    }

    // 1-Finger / Maus Interaktion
    const rect = el.canvas.getBoundingClientRect();
    const px = ev.clientX - rect.left;
    const visDur = getVisibleDuration();
    const sx = ((selStart - viewStart) / visDur) * rect.width;
    const ex = ((selEnd - viewStart) / visDur) * rect.width;

    const hitRadius = ev.pointerType === 'touch' ? 28 : 16;
    const distS = Math.abs(px - sx);
    const distE = Math.abs(px - ex);

    preTouchSelection = null;
    if (distS <= hitRadius && distS <= distE) {
      draggingHandle = 'start';
    } else if (distE <= hitRadius) {
      draggingHandle = 'end';
    } else if (zoom > 1 && ev.shiftKey) {
      draggingHandle = 'pan';
      panAnchorX = ev.clientX;
      panAnchorViewStart = viewStart;
    } else {
      preTouchSelection = { start: selStart, end: selEnd, ts: performance.now() };
      const timeSec = xToTime(ev.clientX);
      if (Math.abs(timeSec - selStart) < Math.abs(timeSec - selEnd)) {
        draggingHandle = 'start';
        setSelection(timeSec, selEnd, false);
      } else {
        draggingHandle = 'end';
        setSelection(selStart, timeSec, false);
      }
    }
  });

  el.canvas.addEventListener('pointermove', (ev) => {
    if (!loadedBuffer || !activePointers.has(ev.pointerId)) return;

    activePointers.set(ev.pointerId, {
      x: ev.clientX,
      y: ev.clientY,
      pointerType: ev.pointerType
    });

    if (draggingHandle === 'pinch') {
      const pts = Array.from(activePointers.values());
      if (pts.length < 2) return;
      const [p1, p2] = pts;
      const curDist = Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const newZoom = Math.max(1, Math.min(64, pinchStartZoom * (curDist / pinchStartDist)));
      const midX = (p1.x + p2.x) * 0.5;
      const rect = el.canvas.getBoundingClientRect();
      const rel = Math.max(0, Math.min(1, (midX - rect.left) / Math.max(1, rect.width)));

      zoom = newZoom;
      viewStart = pinchAnchorTime - rel * getVisibleDuration();
      clampViewStart();
      updatePanSlider();
      drawWaveform();
      return;
    }

    if (!draggingHandle) return;

    if (draggingHandle === 'pan') {
      const rect = el.canvas.getBoundingClientRect();
      const dx = ev.clientX - panAnchorX;
      const dt = (dx / Math.max(1, rect.width)) * getVisibleDuration();
      viewStart = panAnchorViewStart - dt;
      clampViewStart();
      updatePanSlider();
      drawWaveform();
      return;
    }

    const timeSec = xToTime(ev.clientX);
    if (draggingHandle === 'start') {
      setSelection(Math.min(timeSec, selEnd - 0.01), selEnd, false);
    } else if (draggingHandle === 'end') {
      setSelection(selStart, Math.max(timeSec, selStart + 0.01), false);
    }
  });

  function handlePointerEnd(ev) {
    if (!activePointers.has(ev.pointerId)) return;
    activePointers.delete(ev.pointerId);

    try {
      if (
        typeof el.canvas.hasPointerCapture === 'function' &&
        el.canvas.hasPointerCapture(ev.pointerId)
      ) {
        el.canvas.releasePointerCapture(ev.pointerId);
      }
    } catch {
      // Ignorieren
    }

    if (draggingHandle === 'pinch') {
      if (activePointers.size < 2) {
        draggingHandle = null;
      }
      return;
    }

    if (draggingHandle && draggingHandle !== 'pan' && el.chkZeroSnap.checked) {
      setSelection(selStart, selEnd, true);
    }
    if (activePointers.size === 0) {
      draggingHandle = null;
      preTouchSelection = null;
    }
  }

  el.canvas.addEventListener('pointerup', handlePointerEnd);
  el.canvas.addEventListener('pointercancel', handlePointerEnd);
  el.canvas.addEventListener('lostpointercapture', handlePointerEnd);

  el.canvas.addEventListener('wheel', (ev) => {
    if (!loadedBuffer) return;
    ev.preventDefault();
    const factor = ev.deltaY < 0 ? 1.25 : 0.8;
    applyZoom(zoom * factor, xToTime(ev.clientX));
  }, { passive: false });

  // Playback (Vorhören über separaten previewAudioCtx)
  function stopPlayback() {
    previewJobToken += 1;
    if (activeSource) {
      try {
        activeSource.onended = null;
        activeSource.stop();
        activeSource.disconnect();
      } catch {
        // Ignorieren
      }
      activeSource = null;
    }
    isPlaying = false;
    cancelAnimationFrame(rafId);
    rafId = null;
    drawWaveform();
  }

  async function playRange(startSec, endSec, loop = false) {
    if (!loadedBuffer) return;
    cancelUsbLiveSend({ silentReset: true });
    stopPlayback();

    const token = ++previewJobToken;
    const buffer = loadedBuffer;

    // AudioContext direkt synchron in der User-Geste anlegen & entsperren
    const ctx = getPreviewAudioContext({ autoResume: false });
    const resumePromise = ctx.state !== 'running' ? ctx.resume() : null;

    try {
      if (resumePromise) {
        await resumePromise;
      }
      if (token !== previewJobToken || loadedBuffer !== buffer) return;

      await applySinkIdToContext(ctx, previewSelectedSinkId);
      if (token !== previewJobToken || loadedBuffer !== buffer) return;

      if (ctx.state !== 'running') {
        await ctx.resume();
        if (token !== previewJobToken || loadedBuffer !== buffer) return;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const s = Math.max(0, Math.min(buffer.duration, startSec));
      const e = Math.max(s + 0.01, Math.min(buffer.duration, endSec));

      source.loop = loop;
      if (loop) {
        source.loopStart = s;
        source.loopEnd = e;
      }
      source.connect(ctx.destination);

      playOffsetSec = s;
      playEndSec = e;
      playStartTimeCtx = ctx.currentTime;
      isPlaying = true;
      activeSource = source;

      source.onended = () => {
        if (activeSource === source) {
          isPlaying = false;
          activeSource = null;
          cancelAnimationFrame(rafId);
          rafId = null;
          drawWaveform();
        }
      };

      if (loop) {
        source.start(0, s);
      } else {
        source.start(0, s, e - s);
      }

      const tick = () => {
        if (!isPlaying || token !== previewJobToken) return;
        const elapsed = Math.max(0, ctx.currentTime - playStartTimeCtx);
        const span = Math.max(0.01, playEndSec - playOffsetSec);
        const pos = loop
          ? playOffsetSec + (elapsed % span)
          : Math.min(playEndSec, playOffsetSec + elapsed);
        drawWaveform(pos);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    } catch (err) {
      if (token !== previewJobToken) return;
      stopPlayback();
      setStatus('slicer.previewPlayError', { error: err.message || String(err) }, true);
    }
  }

  // Automatische Analyse
  function runAnalysis() {
    if (!loadedBuffer || !monoOverview) return;
    cancelUsbLiveSend({ silentReset: true });
    const maxSlices = Number(el.inputMaxSlices.value) || 8;
    const sensitivity = (Number(el.inputSensitivity.value) || 6) / 10;
    const zeroCrossingSnap = el.chkZeroSnap.checked;

    detectedSlices = analyzeAudio(monoOverview, loadedBuffer.sampleRate, {
      mode: analysisMode,
      maxSlices,
      sensitivity,
      zeroCrossingSnap
    });

    usbSentSlices.clear();
    kitSliceIndex = 0;
    kitShowAllDoneBanner = false;
    activeSliceId = detectedSlices.length > 0 ? detectedSlices[0].id : null;
    if (detectedSlices.length > 0) {
      setSelection(detectedSlices[0].startTime, detectedSlices[0].endTime, false);
    } else {
      drawWaveform();
    }

    el.btnExportZip.disabled = detectedSlices.length === 0;
    renderSlicesList();
    renderKitAssistant();

    if (detectedSlices.length > 0) {
      setStatus('slicer.statusAnalyzed', {
        count: detectedSlices.length,
        modeKey: analysisMode === 'oneshot' ? 'slicer.typeOneshot' : 'slicer.typePhrase'
      });
    } else {
      setStatus('slicer.statusNoSlices');
    }
  }

  function translateSliceType(rawType) {
    if (!rawType) return t('slicer.typeOneshot');
    const lower = String(rawType).toLowerCase();
    if (lower.includes('phrase')) return t('slicer.typePhrase');
    return t('slicer.typeOneshot');
  }

  function renderSlicesList() {
    el.slicesCountBadge.textContent = t('slicer.slicesCount', { count: detectedSlices.length });
    if (detectedSlices.length === 0) {
      el.slicesList.innerHTML = '';
      const empty = document.createElement('div');
      empty.className = 'slices-empty';
      empty.textContent = t('slicer.slicesEmpty');
      el.slicesList.appendChild(empty);
      return;
    }

    el.slicesList.innerHTML = '';
    for (let idx = 0; idx < detectedSlices.length; idx += 1) {
      const s = detectedSlices[idx];
      const isSelected = s.id === activeSliceId;
      const isSent = usbSentSlices.has(idx);
      const card = document.createElement('div');
      card.className = isSelected ? 'slice-card is-selected' : 'slice-card';

      const top = document.createElement('div');
      top.className = 'slice-card__head';

      const title = document.createElement('span');
      title.className = 'slice-card__title';
      title.textContent = isSent
        ? `#${s.id} ✓ · ${translateSliceType(s.type)}`
        : `#${s.id} · ${translateSliceType(s.type)}`;

      const score = document.createElement('span');
      score.className = 'slice-card__score tabular';
      score.textContent = `${s.score}%`;

      top.append(title, score);

      const times = document.createElement('div');
      times.className = 'slice-card__time tabular';
      times.textContent = `${s.startTime.toFixed(2)}s – ${s.endTime.toFixed(2)}s (${s.duration.toFixed(2)}s)`;

      const actions = document.createElement('div');
      actions.className = 'slice-card__actions';

      const btnPlay = document.createElement('button');
      btnPlay.type = 'button';
      btnPlay.className = 'btn btn-panel btn-compact';
      btnPlay.textContent = t('slicer.slicePlay');
      btnPlay.addEventListener('click', () => {
        playRange(s.startTime, s.endTime, false);
      });

      const btnSelect = document.createElement('button');
      btnSelect.type = 'button';
      btnSelect.className = isSelected
        ? 'btn btn-signal btn-compact'
        : 'btn btn-ink btn-compact';
      btnSelect.textContent = isSelected ? t('slicer.sliceActive') : t('slicer.sliceSelect');
      btnSelect.addEventListener('click', () => {
        activeSliceId = s.id;
        kitSliceIndex = idx;
        kitShowAllDoneBanner = false;
        setSelection(s.startTime, s.endTime, false);
        renderSlicesList();
        renderKitAssistant();
      });

      actions.append(btnPlay, btnSelect);
      card.append(top, times, actions);
      el.slicesList.appendChild(card);
    }
  }

  // Export-Pipeline (Fade, Normalize, Mono, Resample via OfflineAudioContext -> 16-bit WAV)
  async function buildWavForRange(startSec, endSec) {
    const sr = loadedBuffer.sampleRate;
    const sIdx = Math.max(0, Math.floor(startSec * sr));
    const eIdx = Math.min(loadedBuffer.length, Math.ceil(endSec * sr));

    const rawChannels = [];
    for (let c = 0; c < loadedBuffer.numberOfChannels; c += 1) {
      rawChannels.push(loadedBuffer.getChannelData(c));
    }

    let channels = sliceChannels(rawChannels, sIdx, eIdx);
    if (el.chkMono.checked && channels.length > 1) {
      channels = [downmixToMono(channels)];
    }

    const fadeInMs = Math.max(0, Number(el.inputFadeIn.value) || 0);
    const fadeOutMs = Math.max(0, Number(el.inputFadeOut.value) || 0);
    if (fadeInMs > 0 || fadeOutMs > 0) {
      channels = applyFadesToChannels(channels, sr, fadeInMs, fadeOutMs);
    }

    if (el.chkNormalize.checked) {
      channels = normalizeChannels(channels, -0.3);
    }

    const targetSrVal = el.selectExportSr.value;
    let exportSr = sr;

    if (targetSrVal !== 'original') {
      const desiredSr = Number(targetSrVal);
      if (desiredSr > 0 && desiredSr !== sr) {
        const frameCount = channels[0].length;
        const targetFrames = Math.max(1, Math.round((frameCount / sr) * desiredSr));
        const offline = new OfflineAudioContext(channels.length, targetFrames, desiredSr);
        const srcBuf = offline.createBuffer(channels.length, frameCount, sr);
        for (let c = 0; c < channels.length; c += 1) {
          srcBuf.copyToChannel(channels[c], c);
        }
        const srcNode = offline.createBufferSource();
        srcNode.buffer = srcBuf;
        srcNode.connect(offline.destination);
        srcNode.start(0);
        const rendered = await offline.startRendering();

        channels = [];
        for (let c = 0; c < rendered.numberOfChannels; c += 1) {
          channels.push(rendered.getChannelData(c));
        }
        exportSr = desiredSr;
      }
    }

    return encodeWav16BitPcm(channels, exportSr);
  }

  function triggerDownload(bytes, filename, mime) {
    const blob = new Blob([bytes], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  async function exportSingleWav() {
    if (!loadedBuffer) return;
    el.btnExportWav.disabled = true;
    setStatus('slicer.statusBuildingWav');
    try {
      const wavBytes = await buildWavForRange(selStart, selEnd);
      const filename = `${fileBaseName}_slice.wav`;
      triggerDownload(wavBytes, filename, 'audio/wav');
      setStatus('slicer.statusExportedWav', { filename });
    } catch (err) {
      setStatus('slicer.statusExportError', { error: err.message || String(err) }, true);
    } finally {
      el.btnExportWav.disabled = false;
    }
  }

  async function exportAllZip() {
    if (!loadedBuffer || detectedSlices.length === 0) return;
    el.btnExportZip.disabled = true;
    setStatus('slicer.statusBuildingZip', { count: detectedSlices.length });
    try {
      const files = [];
      for (const s of detectedSlices) {
        const wavBytes = await buildWavForRange(s.startTime, s.endTime);
        const num = String(s.id).padStart(2, '0');
        files.push({
          name: `${fileBaseName}_${num}.wav`,
          data: wavBytes
        });
      }
      const zipBytes = createZipStore(files);
      const zipName = `${fileBaseName}_kit.zip`;
      triggerDownload(zipBytes, zipName, 'application/zip');
      setStatus('slicer.statusExportedZip', { filename: zipName, count: files.length });
    } catch (err) {
      setStatus('slicer.statusZipError', { error: err.message || String(err) }, true);
    } finally {
      el.btnExportZip.disabled = false;
    }
  }

  // Events verdrahten
  el.btnPickFile.addEventListener('click', () => el.fileInput.click());
  el.fileInput.addEventListener('change', () => {
    if (el.fileInput.files && el.fileInput.files[0]) {
      handleFile(el.fileInput.files[0]);
      el.fileInput.value = '';
    }
  });

  el.dropZone.addEventListener('dragover', (ev) => {
    ev.preventDefault();
    el.dropZone.classList.add('is-dragover');
  });
  el.dropZone.addEventListener('dragleave', () => {
    el.dropZone.classList.remove('is-dragover');
  });
  el.dropZone.addEventListener('drop', (ev) => {
    ev.preventDefault();
    el.dropZone.classList.remove('is-dragover');
    const file = ev.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  });

  el.btnRecord.addEventListener('click', toggleRecording);

  el.btnZoomIn.addEventListener('click', () => applyZoom(zoom * 1.6));
  el.btnZoomOut.addEventListener('click', () => applyZoom(zoom / 1.6));
  el.btnZoomReset.addEventListener('click', () => {
    zoom = 1;
    viewStart = 0;
    updatePanSlider();
    drawWaveform();
  });

  el.panRange.addEventListener('input', () => {
    if (!loadedBuffer) return;
    const maxStart = Math.max(0, loadedBuffer.duration - getVisibleDuration());
    viewStart = (Number(el.panRange.value) / 1000) * maxStart;
    drawWaveform();
  });

  // =========================================================
  // EP-133 USB-AUDIO LIVE-SEND (OS 2.5+ · USB-C)
  // =========================================================

  function isUsbLiveBusy() {
    return usbLivePhase === 'countdown' || usbLivePhase === 'sending';
  }

  function updateUsbButtonsState() {
    const busy = isUsbLiveBusy();
    const hasBuffer = Boolean(loadedBuffer);
    const hasSlices = hasBuffer && detectedSlices.length > 0;
    const allSlicesSent = hasSlices && usbSentSlices.size >= detectedSlices.length;

    el.btnUsbStop.disabled = !busy;
    el.btnUsbSendSel.disabled = !hasBuffer || busy;
    el.btnUsbTestTone.disabled = busy;
    el.btnUsbKitPrev.disabled = !hasSlices || busy;
    el.btnUsbKitNext.disabled = !hasSlices || busy;
    el.btnUsbKitSendNext.disabled = !hasSlices || busy || allSlicesSent;
    el.btnUsbKitReset.disabled = !hasSlices || busy || usbSentSlices.size === 0;
  }

  function renderUsbCountdownButtons() {
    const buttons = el.usbCountdownGroup.querySelectorAll('.usb-cd-btn');
    for (const btn of buttons) {
      const val = Number(btn.dataset.countdown);
      const isSelected = val === usbCountdownSec;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.classList.toggle('btn-ink', isSelected);
      btn.classList.toggle('btn-well', !isSelected);
    }
  }

  function renderUsbOutputBadge() {
    if (!usbSinkSupported) return;
    if (usbDetectedEp133Id !== null && usbSelectedSinkId === usbDetectedEp133Id) {
      el.usbOutputBadge.textContent = t('slicer.usbOutputEpDetected');
    } else if (usbSelectedSinkId) {
      el.usbOutputBadge.textContent = t('slicer.usbOutputCustom');
    } else {
      el.usbOutputBadge.textContent = t('slicer.usbOutputStandardBadge');
    }
  }

  function isPreviewRoutedToEp133() {
    if (previewSelectedSinkId === '') {
      return previewSystemDefaultIsEp133;
    }
    return usbDetectedEp133Id !== null && previewSelectedSinkId === usbDetectedEp133Id;
  }

  function renderPreviewOutputState() {
    if (!usbSinkSupported) return;

    const routedToEp133 = isPreviewRoutedToEp133();
    if (routedToEp133) {
      el.previewOutputBadge.textContent = t('slicer.previewOutputEpBadge');
    } else if (previewSelectedSinkId && !previewSinkUserLocked && previewSystemDefaultIsEp133) {
      el.previewOutputBadge.textContent = t('slicer.previewOutputAutoSwitched');
    } else if (previewSelectedSinkId) {
      el.previewOutputBadge.textContent = t('slicer.usbOutputCustom');
    } else {
      el.previewOutputBadge.textContent = t('slicer.usbOutputStandardBadge');
    }

    el.previewEp133Warn.classList.toggle('is-hidden', !routedToEp133);

    const canOneClickSwitch =
      routedToEp133 &&
      previewAlternativeDevice &&
      typeof previewAlternativeDevice.deviceId === 'string' &&
      previewAlternativeDevice.deviceId.length > 0;

    el.btnPreviewSwitchNonEp.classList.toggle('is-hidden', !canOneClickSwitch);
    if (canOneClickSwitch) {
      const devLabel = previewAlternativeDevice.label || t('slicer.previewFallbackDevice');
      el.btnPreviewSwitchNonEp.textContent = t('slicer.previewSwitchToBtn', { device: devLabel });
    }
  }

  async function applySinkIdToContext(ctx, sinkId) {
    if (!usbSinkSupported || !ctx || typeof ctx.setSinkId !== 'function') return;
    const targetSink = sinkId || '';
    if (typeof ctx.sinkId === 'string' && ctx.sinkId === targetSink) return;
    try {
      await ctx.setSinkId(targetSink);
    } catch (err) {
      setStatus('slicer.usbOutputSwitchError', { error: err.message || String(err) }, true);
    }
  }

  function populateOutputSelect(selectEl, concreteDevices) {
    selectEl.innerHTML = '';

    const defOpt = document.createElement('option');
    defOpt.value = '';
    defOpt.textContent = t('slicer.usbOutputDefault');
    selectEl.appendChild(defOpt);

    let idxCounter = 1;
    for (const dev of concreteDevices) {
      const opt = document.createElement('option');
      opt.value = dev.deviceId;
      opt.textContent = dev.label || `Audio Output ${idxCounter}`;
      selectEl.appendChild(opt);
      idxCounter += 1;
    }
  }

  async function refreshAudioOutputs({ autoSelectEp133 = true } = {}) {
    el.usbSinkRow.classList.toggle('is-hidden', !usbSinkSupported);
    el.usbSinkFallback.classList.toggle('is-hidden', usbSinkSupported);
    el.previewSinkRow.classList.toggle('is-hidden', !usbSinkSupported);
    if (!usbSinkSupported) return;

    let outputs = [];
    if (navigator.mediaDevices && typeof navigator.mediaDevices.enumerateDevices === 'function') {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        outputs = devices.filter(
          (d) => d && d.kind === 'audiooutput' && typeof d.deviceId === 'string' && d.deviceId.length > 0
        );
      } catch {
        outputs = [];
      }
    }

    const validIds = new Set(['']);
    const concreteDevices = [];
    for (const dev of outputs) {
      if (dev.deviceId === 'default' || dev.deviceId === 'communications' || validIds.has(dev.deviceId)) {
        continue;
      }
      validIds.add(dev.deviceId);
      concreteDevices.push(dev);
    }

    populateOutputSelect(el.selectUsbOutput, concreteDevices);
    populateOutputSelect(el.selectPreviewOutput, concreteDevices);

    // 1) USB-Live-Send Ausgang (darf weiterhin automatisch den EP-133 wählen)
    const prevUsbSelected = usbSelectedSinkId;
    const epDevice = findPreferredEp133Output(outputs);
    let preferredEpSinkId = null;
    if (epDevice) {
      if (validIds.has(epDevice.deviceId)) {
        preferredEpSinkId = epDevice.deviceId;
      } else if (epDevice.deviceId === 'default' || epDevice.deviceId === 'communications') {
        preferredEpSinkId = '';
      }
    }
    usbDetectedEp133Id = preferredEpSinkId;

    if (
      autoSelectEp133 &&
      preferredEpSinkId !== null &&
      (!prevUsbSelected || !validIds.has(prevUsbSelected))
    ) {
      usbSelectedSinkId = preferredEpSinkId;
    } else if (validIds.has(prevUsbSelected)) {
      usbSelectedSinkId = prevUsbSelected;
    } else {
      usbSelectedSinkId = '';
    }

    el.selectUsbOutput.value = usbSelectedSinkId;
    renderUsbOutputBadge();

    if (usbSendAudioCtx) {
      await applySinkIdToContext(usbSendAudioCtx, usbSelectedSinkId);
    }

    // 2) Vorhör-Ausgang (wird NIEMALS automatisch auf den EP-133 umgeschaltet!)
    previewSystemDefaultIsEp133 = isDefaultOutputEp133(outputs);
    const nonEpDevice = findNonEp133Output(outputs);
    previewAlternativeDevice =
      nonEpDevice && validIds.has(nonEpDevice.deviceId) ? nonEpDevice : null;

    if (!validIds.has(previewSelectedSinkId)) {
      previewSelectedSinkId = '';
      previewSinkUserLocked = false;
    }

    if (!previewSinkUserLocked) {
      if (previewSystemDefaultIsEp133 && previewAlternativeDevice) {
        // System-Standard ist EP-133 -> Vorhören automatisch auf Lautsprecher/Kopfhörer umleiten
        previewSelectedSinkId = previewAlternativeDevice.deviceId;
      } else if (!previewSystemDefaultIsEp133) {
        previewSelectedSinkId = '';
      }
    }

    el.selectPreviewOutput.value = previewSelectedSinkId;
    renderPreviewOutputState();

    if (previewAudioCtx) {
      await applySinkIdToContext(previewAudioCtx, previewSelectedSinkId);
    }
  }

  function renderUsbLiveDisplay({
    statusText = null,
    counterText = null,
    progressPct = null
  } = {}) {
    el.usbLiveDisplay.classList.toggle('is-countdown', usbLivePhase === 'countdown');
    el.usbLiveDisplay.classList.toggle('is-sending', usbLivePhase === 'sending');
    el.usbLiveDisplay.classList.toggle('is-done', usbLivePhase === 'done');

    if (statusText !== null) {
      el.usbLiveStatus.textContent = statusText;
    } else if (usbLivePhase === 'idle') {
      el.usbLiveStatus.textContent = t('slicer.usbLiveIdle');
    } else if (usbLivePhase === 'done') {
      el.usbLiveStatus.textContent = t('slicer.usbLiveDone', {
        duration: usbLastDoneDuration.toFixed(2)
      });
    } else if (usbLivePhase === 'cancelled') {
      el.usbLiveStatus.textContent = t('slicer.usbLiveCancelled');
    } else if (usbLivePhase === 'countdown') {
      el.usbLiveStatus.textContent = t('slicer.usbLiveCountdown');
    }

    if (counterText !== null) {
      el.usbLiveCounter.textContent = counterText;
    } else if (usbLivePhase === 'idle' || usbLivePhase === 'cancelled') {
      el.usbLiveCounter.textContent = '—';
    } else if (usbLivePhase === 'done') {
      el.usbLiveCounter.textContent = '✓';
    }

    if (progressPct !== null) {
      const clamped = Math.max(0, Math.min(100, progressPct));
      el.usbProgressBar.style.width = `${clamped.toFixed(1)}%`;
    } else if (usbLivePhase === 'idle' || usbLivePhase === 'cancelled') {
      el.usbProgressBar.style.width = '0%';
    } else if (usbLivePhase === 'done') {
      el.usbProgressBar.style.width = '100%';
    }
  }

  function cancelUsbLiveSend({ markCancelled = true, silentReset = false } = {}) {
    const wasBusy = isUsbLiveBusy();
    usbJobToken += 1;

    if (usbCountdownRafId !== null) {
      cancelAnimationFrame(usbCountdownRafId);
      usbCountdownRafId = null;
    }
    if (usbCountdownResolve) {
      const resolvePending = usbCountdownResolve;
      usbCountdownResolve = null;
      resolvePending(false);
    }
    if (usbPlayRafId !== null) {
      cancelAnimationFrame(usbPlayRafId);
      usbPlayRafId = null;
    }
    if (usbActiveSource) {
      try {
        usbActiveSource.onended = null;
        usbActiveSource.stop();
        usbActiveSource.disconnect();
      } catch {
        // Ignorieren
      }
      usbActiveSource = null;
    }

    if (silentReset) {
      usbLivePhase = 'idle';
    } else if (markCancelled && wasBusy) {
      usbLivePhase = 'cancelled';
    } else if (!wasBusy && usbLivePhase !== 'done') {
      usbLivePhase = 'idle';
    }

    renderUsbLiveDisplay();
    updateUsbButtonsState();
    if (wasBusy) {
      drawWaveform();
    }
  }

  function renderKitAssistant() {
    const total = detectedSlices.length;
    const sentCount = usbSentSlices.size;

    el.usbKitProgress.textContent = t('slicer.usbKitProgress', {
      sent: sentCount,
      total
    });

    if (total === 0) {
      el.usbKitCurrent.textContent = t('slicer.usbKitEmpty');
      el.usbKitCurrent.classList.remove('is-sent');
      updateUsbButtonsState();
      return;
    }

    if (kitSliceIndex < 0 || kitSliceIndex >= total) {
      kitSliceIndex = 0;
    }

    const slice = detectedSlices[kitSliceIndex];
    const isSent = usbSentSlices.has(kitSliceIndex);
    const allDone = sentCount >= total;

    if (allDone && kitShowAllDoneBanner) {
      el.usbKitCurrent.textContent = t('slicer.usbKitAllDone', { total });
      el.usbKitCurrent.classList.add('is-sent');
    } else {
      const key = isSent ? 'slicer.usbKitCurrentSent' : 'slicer.usbKitCurrent';
      el.usbKitCurrent.textContent = t(key, {
        current: kitSliceIndex + 1,
        total,
        duration: slice.duration.toFixed(2)
      });
      el.usbKitCurrent.classList.toggle('is-sent', isSent);
    }

    updateUsbButtonsState();
  }

  function runSilentVisualCountdown(seconds, token) {
    if (seconds <= 0) return Promise.resolve(true);

    return new Promise((resolve) => {
      const totalMs = seconds * 1000;
      const startMs = performance.now();
      let settled = false;

      const finish = (completed) => {
        if (settled) return;
        settled = true;
        if (usbCountdownRafId !== null) {
          cancelAnimationFrame(usbCountdownRafId);
          usbCountdownRafId = null;
        }
        if (usbCountdownResolve === finish) {
          usbCountdownResolve = null;
        }
        resolve(completed);
      };

      usbCountdownResolve = finish;
      usbLivePhase = 'countdown';
      updateUsbButtonsState();

      const step = () => {
        if (token !== usbJobToken) {
          finish(false);
          return;
        }
        const elapsedMs = performance.now() - startMs;
        const remainingMs = Math.max(0, totalMs - elapsedMs);
        const remainingWhole = Math.max(1, Math.ceil(remainingMs / 1000));
        const pct = (elapsedMs / totalMs) * 100;

        renderUsbLiveDisplay({
          statusText: t('slicer.usbLiveCountdown'),
          counterText: String(remainingWhole),
          progressPct: pct
        });

        if (elapsedMs >= totalMs) {
          finish(true);
          return;
        }
        usbCountdownRafId = requestAnimationFrame(step);
      };

      step();
    });
  }

  async function startUsbLiveSend({
    channels,
    sampleRate,
    countdownSec,
    mode = 'selection',
    rangeStartSec = null,
    onComplete = null
  }) {
    if (!channels || channels.length === 0 || !channels[0] || channels[0].length === 0) {
      setStatus('slicer.usbStatusEmptyRange', {}, true);
      return;
    }

    stopPlayback();
    cancelUsbLiveSend({ silentReset: true });

    const token = ++usbJobToken;
    usbLiveMode = mode;

    // Sofort als aktiv markieren, damit während async resume()/setSinkId() kein Doppelklick-Race entsteht
    const frameCount = channels[0].length;
    const durationSec = frameCount / sampleRate;
    const totalFormatted = durationSec.toFixed(1);
    usbLivePhase = countdownSec > 0 ? 'countdown' : 'sending';
    updateUsbButtonsState();
    if (countdownSec > 0) {
      renderUsbLiveDisplay({
        statusText: t('slicer.usbLiveCountdown'),
        counterText: String(Math.ceil(countdownSec)),
        progressPct: 0
      });
    } else {
      const statusKey =
        usbLiveMode === 'testtone' ? 'slicer.usbLiveTestTone' : 'slicer.usbLiveSending';
      renderUsbLiveDisplay({
        statusText: t(statusKey, { elapsed: '0.0', total: totalFormatted }),
        counterText: `0.0s / ${totalFormatted}s`,
        progressPct: 0
      });
    }

    // Separaten USB-Send-AudioContext direkt in der User-Geste anlegen & entsperren (wichtig für iOS/Android!)
    const ctx = getUsbSendAudioContext({ autoResume: false });
    const resumePromise = ctx.state !== 'running' ? ctx.resume() : null;

    try {
      if (resumePromise) {
        await resumePromise;
      }
      if (token !== usbJobToken) return;

      await applySinkIdToContext(ctx, usbSelectedSinkId);
      if (token !== usbJobToken) return;

      // Rein visueller, 100% stummer Countdown (kein Piepton!)
      const completedCountdown = await runSilentVisualCountdown(countdownSec, token);
      if (!completedCountdown || token !== usbJobToken) return;

      if (ctx.state !== 'running') {
        await ctx.resume();
        if (token !== usbJobToken) return;
      }

      const audioBuffer = ctx.createBuffer(channels.length, frameCount, sampleRate);
      for (let c = 0; c < channels.length; c += 1) {
        audioBuffer.copyToChannel(channels[c], c);
      }

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.loop = false;
      source.connect(ctx.destination);

      usbActiveSource = source;
      usbLivePhase = 'sending';
      updateUsbButtonsState();

      const startCtxTime = ctx.currentTime;

      source.onended = () => {
        if (token !== usbJobToken) return;
        usbActiveSource = null;
        if (usbPlayRafId !== null) {
          cancelAnimationFrame(usbPlayRafId);
          usbPlayRafId = null;
        }
        usbLivePhase = 'done';
        usbLastDoneDuration = durationSec;
        renderUsbLiveDisplay();
        updateUsbButtonsState();
        drawWaveform();
        if (typeof onComplete === 'function') {
          onComplete();
        }
      };

      source.start(0);

      const tickPlayback = () => {
        if (token !== usbJobToken || usbLivePhase !== 'sending') return;
        const elapsed = Math.min(durationSec, Math.max(0, ctx.currentTime - startCtxTime));
        const pct = durationSec > 0 ? (elapsed / durationSec) * 100 : 100;
        const statusKey =
          usbLiveMode === 'testtone' ? 'slicer.usbLiveTestTone' : 'slicer.usbLiveSending';

        renderUsbLiveDisplay({
          statusText: t(statusKey, {
            elapsed: elapsed.toFixed(1),
            total: totalFormatted
          }),
          counterText: `${elapsed.toFixed(1)}s / ${totalFormatted}s`,
          progressPct: pct
        });

        if (rangeStartSec !== null) {
          drawWaveform(rangeStartSec + elapsed);
        }

        usbPlayRafId = requestAnimationFrame(tickPlayback);
      };

      tickPlayback();
    } catch (err) {
      if (token !== usbJobToken) return;
      cancelUsbLiveSend({ silentReset: true });
      setStatus('slicer.usbStatusSendError', { error: err.message || String(err) }, true);
    }
  }

  function extractRawBufferChannels() {
    if (!loadedBuffer) return [];
    const raw = [];
    for (let c = 0; c < loadedBuffer.numberOfChannels; c += 1) {
      raw.push(loadedBuffer.getChannelData(c));
    }
    return raw;
  }

  function getLiveSendProcessingOptions() {
    return {
      mono: el.chkMono.checked,
      fadeInMs: Math.max(0, Number(el.inputFadeIn.value) || 0),
      fadeOutMs: Math.max(0, Number(el.inputFadeOut.value) || 0),
      normalize: el.chkNormalize.checked
    };
  }

  function sendSelectionViaUsb() {
    if (!loadedBuffer) return;
    const channels = prepareSliceChannelsForLiveSend(
      extractRawBufferChannels(),
      loadedBuffer.sampleRate,
      selStart,
      selEnd,
      getLiveSendProcessingOptions()
    );
    startUsbLiveSend({
      channels,
      sampleRate: loadedBuffer.sampleRate,
      countdownSec: usbCountdownSec,
      mode: 'selection',
      rangeStartSec: selStart
    });
  }

  function sendCalibrationToneViaUsb() {
    const ctx = getUsbSendAudioContext();
    const tone = generateCalibrationTone(ctx.sampleRate, {
      durationSec: 0.75,
      freqHz: 440,
      gainDb: -6,
      fadeMs: 12
    });
    startUsbLiveSend({
      channels: [tone],
      sampleRate: ctx.sampleRate,
      countdownSec: 0,
      mode: 'testtone',
      rangeStartSec: null
    });
  }

  function selectKitSliceAt(index) {
    if (detectedSlices.length === 0) return;
    const total = detectedSlices.length;
    kitSliceIndex = ((index % total) + total) % total;
    kitShowAllDoneBanner = false;
    const slice = detectedSlices[kitSliceIndex];
    activeSliceId = slice.id;
    setSelection(slice.startTime, slice.endTime, false);
    renderSlicesList();
    renderKitAssistant();
  }

  function sendCurrentKitSliceAndAdvance() {
    if (!loadedBuffer || detectedSlices.length === 0) return;
    if (usbSentSlices.size >= detectedSlices.length) {
      kitShowAllDoneBanner = true;
      renderKitAssistant();
      return;
    }
    if (kitSliceIndex < 0 || kitSliceIndex >= detectedSlices.length) {
      kitSliceIndex = 0;
    }

    const sentIdx = kitSliceIndex;
    const slice = detectedSlices[sentIdx];
    activeSliceId = slice.id;
    kitShowAllDoneBanner = false;
    setSelection(slice.startTime, slice.endTime, false);
    renderSlicesList();
    renderKitAssistant();

    const channels = prepareSliceChannelsForLiveSend(
      extractRawBufferChannels(),
      loadedBuffer.sampleRate,
      slice.startTime,
      slice.endTime,
      getLiveSendProcessingOptions()
    );

    startUsbLiveSend({
      channels,
      sampleRate: loadedBuffer.sampleRate,
      countdownSec: usbCountdownSec,
      mode: 'kit',
      rangeStartSec: slice.startTime,
      onComplete: () => {
        if (sentIdx >= detectedSlices.length) return;
        usbSentSlices.add(sentIdx);
        const nextIdx = getNextUnsentSliceIndex(detectedSlices.length, sentIdx, usbSentSlices);
        if (nextIdx !== -1) {
          kitSliceIndex = nextIdx;
          kitShowAllDoneBanner = false;
          const nextSlice = detectedSlices[nextIdx];
          activeSliceId = nextSlice.id;
          setSelection(nextSlice.startTime, nextSlice.endTime, false);
        } else {
          kitShowAllDoneBanner = true;
        }
        renderSlicesList();
        renderKitAssistant();
      }
    });
  }

  el.btnPlaySel.addEventListener('click', () => playRange(selStart, selEnd, playLoop));
  el.btnPlayAll.addEventListener('click', () => {
    if (loadedBuffer) playRange(0, loadedBuffer.duration, false);
  });
  el.btnStopPlay.addEventListener('click', () => {
    stopPlayback();
    cancelUsbLiveSend({ markCancelled: true });
  });
  el.btnLoop.addEventListener('click', () => {
    playLoop = !playLoop;
    renderLoopButton();
  });

  el.btnModeOneshot.addEventListener('click', () => {
    analysisMode = 'oneshot';
    el.btnModeOneshot.classList.add('btn-ink');
    el.btnModeOneshot.classList.remove('btn-well');
    el.btnModePhrase.classList.remove('btn-ink');
    el.btnModePhrase.classList.add('btn-well');
  });
  el.btnModePhrase.addEventListener('click', () => {
    analysisMode = 'phrase';
    el.btnModePhrase.classList.add('btn-ink');
    el.btnModePhrase.classList.remove('btn-well');
    el.btnModeOneshot.classList.remove('btn-ink');
    el.btnModeOneshot.classList.add('btn-well');
  });

  el.inputMaxSlices.addEventListener('input', () => {
    el.maxSlicesReadout.textContent = el.inputMaxSlices.value;
  });
  el.inputSensitivity.addEventListener('input', () => {
    el.sensitivityReadout.textContent = el.inputSensitivity.value;
  });

  el.btnAnalyze.addEventListener('click', runAnalysis);

  el.inputStartSec.addEventListener('change', () => {
    setSelection(Number(el.inputStartSec.value) || 0, selEnd, el.chkZeroSnap.checked);
  });
  el.inputEndSec.addEventListener('change', () => {
    setSelection(selStart, Number(el.inputEndSec.value) || 0, el.chkZeroSnap.checked);
  });

  el.btnExportWav.addEventListener('click', exportSingleWav);
  el.btnExportZip.addEventListener('click', exportAllZip);

  // USB-Audio Live-Send Events
  el.usbCountdownGroup.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.usb-cd-btn');
    if (!btn) return;
    const sec = Number(btn.dataset.countdown);
    if (Number.isFinite(sec) && sec >= 0) {
      usbCountdownSec = sec;
      renderUsbCountdownButtons();
    }
  });

  el.selectPreviewOutput.addEventListener('change', async () => {
    previewSelectedSinkId = el.selectPreviewOutput.value || '';
    previewSinkUserLocked = true;
    renderPreviewOutputState();
    if (previewAudioCtx) {
      await applySinkIdToContext(previewAudioCtx, previewSelectedSinkId);
    }
  });

  el.btnPreviewRefreshOutputs.addEventListener('click', () => {
    refreshAudioOutputs({ autoSelectEp133: true });
  });

  el.btnPreviewSwitchNonEp.addEventListener('click', async () => {
    if (!previewAlternativeDevice || !previewAlternativeDevice.deviceId) return;
    previewSelectedSinkId = previewAlternativeDevice.deviceId;
    previewSinkUserLocked = true;
    el.selectPreviewOutput.value = previewSelectedSinkId;
    renderPreviewOutputState();
    if (previewAudioCtx) {
      await applySinkIdToContext(previewAudioCtx, previewSelectedSinkId);
    }
  });

  el.selectUsbOutput.addEventListener('change', async () => {
    usbSelectedSinkId = el.selectUsbOutput.value || '';
    renderUsbOutputBadge();
    if (usbSendAudioCtx) {
      await applySinkIdToContext(usbSendAudioCtx, usbSelectedSinkId);
    }
  });

  el.btnUsbRefreshOutputs.addEventListener('click', () => {
    refreshAudioOutputs({ autoSelectEp133: true });
  });

  if (
    usbSinkSupported &&
    navigator.mediaDevices &&
    typeof navigator.mediaDevices.addEventListener === 'function'
  ) {
    navigator.mediaDevices.addEventListener('devicechange', () => {
      refreshAudioOutputs({ autoSelectEp133: true });
    });
  }

  el.btnUsbStop.addEventListener('click', () => {
    cancelUsbLiveSend({ markCancelled: true });
  });
  el.btnUsbSendSel.addEventListener('click', sendSelectionViaUsb);
  el.btnUsbTestTone.addEventListener('click', sendCalibrationToneViaUsb);

  el.btnUsbKitPrev.addEventListener('click', () => selectKitSliceAt(kitSliceIndex - 1));
  el.btnUsbKitNext.addEventListener('click', () => selectKitSliceAt(kitSliceIndex + 1));
  el.btnUsbKitSendNext.addEventListener('click', sendCurrentKitSliceAndAdvance);
  el.btnUsbKitReset.addEventListener('click', () => {
    usbSentSlices.clear();
    kitShowAllDoneBanner = false;
    if (detectedSlices.length > 0) {
      selectKitSliceAt(0);
    } else {
      kitSliceIndex = 0;
      renderKitAssistant();
    }
  });

  window.addEventListener('resize', () => drawWaveform());

  // Alle dynamischen Slicer-Texte & Canvas bei Sprachwechsel sofort aktualisieren
  onLanguageChange(() => {
    renderStatus();
    renderChannelInfo();
    renderRecordButton();
    renderLoopButton();
    renderSlicesList();
    renderKitAssistant();
    renderUsbLiveDisplay();
    refreshAudioOutputs({ autoSelectEp133: false });
    drawWaveform();
  });

  enableControls(false);
  renderStatus();
  renderRecordButton();
  renderLoopButton();
  renderSlicesList();
  renderUsbCountdownButtons();
  renderUsbLiveDisplay();
  renderKitAssistant();
  refreshAudioOutputs({ autoSelectEp133: true });
  drawWaveform();

  return {
    redraw: () => drawWaveform()
  };
}
