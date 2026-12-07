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

export function initSampleSlicer() {
  // Audio-Zustand
  let audioCtx = null;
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

  // Playback-Zustand
  let activeSource = null;
  let isPlaying = false;
  let playStartTimeCtx = 0;
  let playOffsetSec = 0;
  let playEndSec = 0;
  let playLoop = false;
  let rafId = null;

  // Mikrofon-Aufnahme-Zustand
  let mediaRecorder = null;
  let micStream = null;
  let micAnalyser = null;
  let micRafId = null;
  let micTimerId = null;
  let recStartMs = 0;
  let recChunks = [];

  // Canvas-Interaktion
  let draggingHandle = null; // 'start' | 'end' | 'pan' | null
  let panAnchorX = 0;
  let panAnchorViewStart = 0;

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
    btnExportZip: document.getElementById('btn-export-zip')
  };

  let analysisMode = 'oneshot';

  function getAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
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

  function setStatus(msg, isError = false) {
    el.slicerStatus.textContent = msg;
    el.slicerStatus.classList.toggle('text-signal', isError);
    el.slicerStatus.classList.toggle('text-muted', !isError);
  }

  // AudioBuffer in den Slicer laden
  function loadAudioBuffer(buffer, name) {
    stopPlayback();
    loadedBuffer = buffer;
    fileBaseName = sanitizeFilename(name, 'sample');

    const channels = [];
    for (let c = 0; c < buffer.numberOfChannels; c += 1) {
      channels.push(buffer.getChannelData(c));
    }
    monoOverview = downmixToMono(channels);

    selStart = 0;
    selEnd = Math.min(buffer.duration, buffer.duration);
    zoom = 1;
    viewStart = 0;
    detectedSlices = [];
    activeSliceId = null;

    el.infoSampleRate.textContent = `${buffer.sampleRate} Hz`;
    el.infoChannels.textContent = buffer.numberOfChannels === 1 ? 'Mono' : `${buffer.numberOfChannels} ch`;
    el.infoTotalDur.textContent = formatSec(buffer.duration);

    enableControls(true);
    syncSelectionUI();
    updatePanSlider();
    renderSlicesList();
    drawWaveform();
    setStatus(`Geladen: ${fileBaseName} (${formatSec(buffer.duration)})`);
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
  }

  async function handleFile(file) {
    if (!file) return;
    setStatus(`Dekodiere ${file.name} …`);
    try {
      const ctx = getAudioContext();
      const arrayBuf = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuf);
      loadAudioBuffer(decoded, file.name);
    } catch (err) {
      setStatus(`Fehler beim Laden: ${err.message || 'Format nicht unterstützt'}`, true);
    }
  }

  // Mikrofon / Line-In Aufnahme
  async function toggleRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      stopRecording();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus('Mikrofon-Aufnahme wird in diesem Browser nicht unterstützt (HTTPS erforderlich).', true);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStream = stream;
      recChunks = [];

      const ctx = getAudioContext();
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
        cleanupMic();
        if (recChunks.length === 0) return;
        setStatus('Verarbeite Aufnahme …');
        try {
          const blob = new Blob(recChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
          const arr = await blob.arrayBuffer();
          const decoded = await getAudioContext().decodeAudioData(arr);
          const ts = new Date().toTimeString().slice(0, 8).replace(/:/g, '');
          loadAudioBuffer(decoded, `rec_${ts}`);
        } catch (err) {
          setStatus(`Aufnahme konnte nicht dekodiert werden: ${err.message || err}`, true);
        }
      };

      mediaRecorder.start();
      recStartMs = performance.now();
      el.btnRecord.textContent = 'Aufnahme stoppen';
      el.btnRecord.classList.add('bg-signal', 'text-white');
      el.btnRecord.classList.remove('bg-well', 'text-ink');
      el.recIndicator.classList.remove('hidden');
      setStatus('Aufnahme läuft …');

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
      setStatus(`Mikrofon-Zugriff verweigert: ${err.message || err}`, true);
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
    el.btnRecord.textContent = 'Mic / Line-In';
    el.btnRecord.classList.remove('bg-signal', 'text-white');
    el.btnRecord.classList.add('bg-well', 'text-ink');
    el.recIndicator.classList.add('hidden');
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

    if (dur > 20) {
      el.ep133LimitWarn.classList.remove('hidden');
    } else {
      el.ep133LimitWarn.classList.add('hidden');
    }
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
      s = findNearestZeroCrossing(monoOverview, Math.round(s * sr), win) / sr;
      e = findNearestZeroCrossing(monoOverview, Math.round(e * sr), win) / sr;
    }

    selStart = s;
    selEnd = e;
    syncSelectionUI();
    drawWaveform();
  }

  // Zoom & Pan
  function getVisibleDuration() {
    if (!loadedBuffer) return 1;
    return loadedBuffer.duration / zoom;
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
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Audiodatei hierher ziehen oder Mikrofon starten', w / 2, h / 2 + 4);
      return;
    }

    const sr = loadedBuffer.sampleRate;
    const visDur = getVisibleDuration();
    const visEnd = viewStart + visDur;
    const timeToX = (t) => ((t - viewStart) / visDur) * w;

    // Erkannte Slices hinterlegen
    for (const s of detectedSlices) {
      const sx = timeToX(s.startTime);
      const ex = timeToX(s.endTime);
      if (ex < 0 || sx > w) continue;
      const isSelected = s.id === activeSliceId;
      ctx.fillStyle = isSelected ? 'rgba(255, 79, 23, 0.22)' : 'rgba(31, 157, 85, 0.14)';
      ctx.fillRect(sx, 0, Math.max(2, ex - sx), h);

      ctx.fillStyle = isSelected ? '#FF4F17' : '#1F9D55';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`#${s.id}`, Math.max(2, sx + 3), 12);
    }

    // Aktuelle Auswahl hervorheben
    const selX1 = timeToX(selStart);
    const selX2 = timeToX(selEnd);
    ctx.fillStyle = 'rgba(255, 79, 23, 0.12)';
    ctx.fillRect(selX1, 0, Math.max(1, selX2 - selX1), h);

    // Wellenform-Min/Max pro Pixelspalte
    const startIdx = Math.max(0, Math.floor(viewStart * sr));
    const endIdx = Math.min(monoOverview.length, Math.ceil(visEnd * sr));
    const samplesPerPx = (endIdx - startIdx) / w;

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
      const yTop = ((1 - max) * 0.5) * (h - 16) + 8;
      const yBot = ((1 - min) * 0.5) * (h - 16) + 8;
      ctx.fillRect(x, yTop, 1, Math.max(1, yBot - yTop));
    }

    // Start- & End-Marker
    drawMarker(ctx, selX1, h, '#FF4F17', 'S');
    drawMarker(ctx, selX2, h, '#171717', 'E');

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

  function drawMarker(ctx, x, h, color, label) {
    if (x < -12 || x > ctx.canvas.width + 12) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.fillRect(x - 8, h - 18, 16, 18);
    ctx.fillStyle = '#F5F4F0';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, h - 5);
  }

  // Pointer-Interaktion auf Canvas (Start/End-Marker verschieben)
  function xToTime(clientX) {
    const rect = el.canvas.getBoundingClientRect();
    const rel = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return viewStart + rel * getVisibleDuration();
  }

  el.canvas.addEventListener('pointerdown', (ev) => {
    if (!loadedBuffer) return;
    const rect = el.canvas.getBoundingClientRect();
    const px = ev.clientX - rect.left;
    const visDur = getVisibleDuration();
    const sx = ((selStart - viewStart) / visDur) * rect.width;
    const ex = ((selEnd - viewStart) / visDur) * rect.width;

    const hitRadius = 22;
    const distS = Math.abs(px - sx);
    const distE = Math.abs(px - ex);

    if (distS <= hitRadius && distS <= distE) {
      draggingHandle = 'start';
    } else if (distE <= hitRadius) {
      draggingHandle = 'end';
    } else if (zoom > 1 && ev.shiftKey) {
      draggingHandle = 'pan';
      panAnchorX = ev.clientX;
      panAnchorViewStart = viewStart;
    } else {
      // Direkt zum geklickten Zeitpunkt springen (nächster Marker)
      const t = xToTime(ev.clientX);
      if (Math.abs(t - selStart) < Math.abs(t - selEnd)) {
        draggingHandle = 'start';
        setSelection(t, selEnd, false);
      } else {
        draggingHandle = 'end';
        setSelection(selStart, t, false);
      }
    }
    el.canvas.setPointerCapture(ev.pointerId);
  });

  el.canvas.addEventListener('pointermove', (ev) => {
    if (!draggingHandle || !loadedBuffer) return;
    if (draggingHandle === 'pan') {
      const rect = el.canvas.getBoundingClientRect();
      const dx = ev.clientX - panAnchorX;
      const dt = (dx / rect.width) * getVisibleDuration();
      viewStart = panAnchorViewStart - dt;
      clampViewStart();
      updatePanSlider();
      drawWaveform();
      return;
    }
    const t = xToTime(ev.clientX);
    if (draggingHandle === 'start') {
      setSelection(Math.min(t, selEnd - 0.01), selEnd, false);
    } else if (draggingHandle === 'end') {
      setSelection(selStart, Math.max(t, selStart + 0.01), false);
    }
  });

  el.canvas.addEventListener('pointerup', (ev) => {
    if (!draggingHandle) return;
    if (draggingHandle !== 'pan' && el.chkZeroSnap.checked) {
      setSelection(selStart, selEnd, true);
    }
    draggingHandle = null;
    if (el.canvas.hasPointerCapture(ev.pointerId)) {
      el.canvas.releasePointerCapture(ev.pointerId);
    }
  });

  el.canvas.addEventListener('wheel', (ev) => {
    if (!loadedBuffer) return;
    ev.preventDefault();
    const factor = ev.deltaY < 0 ? 1.25 : 0.8;
    applyZoom(zoom * factor, xToTime(ev.clientX));
  }, { passive: false });

  // Playback
  function stopPlayback() {
    if (activeSource) {
      try {
        activeSource.onended = null;
        activeSource.stop();
      } catch {
        // Ignorieren
      }
      activeSource = null;
    }
    isPlaying = false;
    cancelAnimationFrame(rafId);
    drawWaveform();
  }

  function playRange(startSec, endSec, loop = false) {
    if (!loadedBuffer) return;
    stopPlayback();

    const ctx = getAudioContext();
    const source = ctx.createBufferSource();
    source.buffer = loadedBuffer;

    const s = Math.max(0, Math.min(loadedBuffer.duration, startSec));
    const e = Math.max(s + 0.01, Math.min(loadedBuffer.duration, endSec));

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
        drawWaveform();
      }
    };

    if (loop) {
      source.start(0, s);
    } else {
      source.start(0, s, e - s);
    }

    const tick = () => {
      if (!isPlaying) return;
      const elapsed = ctx.currentTime - playStartTimeCtx;
      const span = Math.max(0.01, playEndSec - playOffsetSec);
      const pos = loop
        ? playOffsetSec + (elapsed % span)
        : Math.min(playEndSec, playOffsetSec + elapsed);
      drawWaveform(pos);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  // Automatische Analyse
  function runAnalysis() {
    if (!loadedBuffer || !monoOverview) return;
    const maxSlices = Number(el.inputMaxSlices.value) || 8;
    const sensitivity = (Number(el.inputSensitivity.value) || 6) / 10;
    const zeroCrossingSnap = el.chkZeroSnap.checked;

    detectedSlices = analyzeAudio(monoOverview, loadedBuffer.sampleRate, {
      mode: analysisMode,
      maxSlices,
      sensitivity,
      zeroCrossingSnap
    });

    activeSliceId = detectedSlices.length > 0 ? detectedSlices[0].id : null;
    if (detectedSlices.length > 0) {
      setSelection(detectedSlices[0].startTime, detectedSlices[0].endTime, false);
    } else {
      drawWaveform();
    }

    el.btnExportZip.disabled = detectedSlices.length === 0;
    renderSlicesList();
    setStatus(
      detectedSlices.length > 0
        ? `${detectedSlices.length} Slices (${analysisMode === 'oneshot' ? 'One-Shot' : 'Phrase'}) erkannt.`
        : 'Keine deutlichen Abschnitte gefunden — Empfindlichkeit erhöhen.'
    );
  }

  function renderSlicesList() {
    el.slicesCountBadge.textContent = `${detectedSlices.length} Slices`;
    if (detectedSlices.length === 0) {
      el.slicesList.innerHTML =
        '<div class="text-xs font-mono text-muted col-span-full py-3 text-center">Noch keine Slices analysiert. Klicke auf „Analysieren“.</div>';
      return;
    }

    el.slicesList.innerHTML = '';
    for (const s of detectedSlices) {
      const isSelected = s.id === activeSliceId;
      const card = document.createElement('div');
      card.className = `rounded-lg border p-2.5 flex flex-col gap-2 transition ${
        isSelected ? 'bg-chassis border-signal ring-1 ring-signal' : 'bg-well border-ink/40'
      }`;

      const top = document.createElement('div');
      top.className = 'flex items-center justify-between gap-2 font-mono text-xs';
      top.innerHTML = `
        <span class="font-bold">#${s.id} · ${s.type}</span>
        <span class="px-1.5 py-0.5 rounded bg-ink text-chassis text-[10px] tabular-nums">${s.score}%</span>
      `;

      const times = document.createElement('div');
      times.className = 'font-mono text-[11px] text-muted tabular-nums';
      times.textContent = `${s.startTime.toFixed(2)}s – ${s.endTime.toFixed(2)}s (${s.duration.toFixed(2)}s)`;

      const actions = document.createElement('div');
      actions.className = 'grid grid-cols-2 gap-1.5';

      const btnPlay = document.createElement('button');
      btnPlay.type = 'button';
      btnPlay.className = 'min-h-[36px] rounded-md bg-panel border border-ink font-mono text-xs font-semibold cursor-pointer active:translate-y-px';
      btnPlay.textContent = '▶ Play';
      btnPlay.addEventListener('click', () => {
        playRange(s.startTime, s.endTime, false);
      });

      const btnSelect = document.createElement('button');
      btnSelect.type = 'button';
      btnSelect.className = `min-h-[36px] rounded-md border border-ink font-mono text-xs font-semibold cursor-pointer active:translate-y-px ${
        isSelected ? 'bg-signal text-white' : 'bg-ink text-chassis'
      }`;
      btnSelect.textContent = isSelected ? 'Aktiv' : 'Auswählen';
      btnSelect.addEventListener('click', () => {
        activeSliceId = s.id;
        setSelection(s.startTime, s.endTime, false);
        renderSlicesList();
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
    setStatus('Erzeuge WAV …');
    try {
      const wavBytes = await buildWavForRange(selStart, selEnd);
      const filename = `${fileBaseName}_slice.wav`;
      triggerDownload(wavBytes, filename, 'audio/wav');
      setStatus(`Exportiert: ${filename}`);
    } catch (err) {
      setStatus(`Exportfehler: ${err.message || err}`, true);
    } finally {
      el.btnExportWav.disabled = false;
    }
  }

  async function exportAllZip() {
    if (!loadedBuffer || detectedSlices.length === 0) return;
    el.btnExportZip.disabled = true;
    setStatus(`Erzeuge ZIP mit ${detectedSlices.length} Slices …`);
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
      setStatus(`Drum-Kit exportiert: ${zipName} (${files.length} WAVs)`);
    } catch (err) {
      setStatus(`ZIP-Exportfehler: ${err.message || err}`, true);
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
    el.dropZone.classList.add('border-signal', 'bg-chassis');
  });
  el.dropZone.addEventListener('dragleave', () => {
    el.dropZone.classList.remove('border-signal', 'bg-chassis');
  });
  el.dropZone.addEventListener('drop', (ev) => {
    ev.preventDefault();
    el.dropZone.classList.remove('border-signal', 'bg-chassis');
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

  el.btnPlaySel.addEventListener('click', () => playRange(selStart, selEnd, playLoop));
  el.btnPlayAll.addEventListener('click', () => {
    if (loadedBuffer) playRange(0, loadedBuffer.duration, false);
  });
  el.btnStopPlay.addEventListener('click', stopPlayback);
  el.btnLoop.addEventListener('click', () => {
    playLoop = !playLoop;
    el.btnLoop.setAttribute('aria-pressed', playLoop ? 'true' : 'false');
    el.btnLoop.textContent = playLoop ? 'Loop: AN' : 'Loop: AUS';
    el.btnLoop.classList.toggle('bg-ink', playLoop);
    el.btnLoop.classList.toggle('text-chassis', playLoop);
    el.btnLoop.classList.toggle('bg-well', !playLoop);
    el.btnLoop.classList.toggle('text-ink', !playLoop);
  });

  el.btnModeOneshot.addEventListener('click', () => {
    analysisMode = 'oneshot';
    el.btnModeOneshot.classList.add('bg-ink', 'text-chassis');
    el.btnModeOneshot.classList.remove('bg-well', 'text-ink');
    el.btnModePhrase.classList.remove('bg-ink', 'text-chassis');
    el.btnModePhrase.classList.add('bg-well', 'text-ink');
  });
  el.btnModePhrase.addEventListener('click', () => {
    analysisMode = 'phrase';
    el.btnModePhrase.classList.add('bg-ink', 'text-chassis');
    el.btnModePhrase.classList.remove('bg-well', 'text-ink');
    el.btnModeOneshot.classList.remove('bg-ink', 'text-chassis');
    el.btnModeOneshot.classList.add('bg-well', 'text-ink');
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

  window.addEventListener('resize', () => drawWaveform());

  enableControls(false);
  drawWaveform();

  return {
    redraw: () => drawWaveform()
  };
}
