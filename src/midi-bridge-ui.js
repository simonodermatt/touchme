import {
  STORAGE_KEY,
  DEFAULT_SETTINGS,
  TOUCHME_REGEX,
  EP133_REGEX,
  sanitizeSettings,
  formatNoteName,
  clampMidiNote,
  resolveOutputChannel,
  findBestPort,
  processMidiMessage
} from './midi-core.js';
import { t, onLanguageChange } from './i18n.js';

const MAX_LOG_ROWS = 40;

export function initMidiBridge() {
  let midiAccess = null;
  let activeInput = null;
  let activeOutput = null;
  let forwardedCount = 0;
  let wakeLockSentinel = null;
  let wakeLockWanted = false;
  let ledInTimer = null;
  let ledOutTimer = null;

  // Logischer UI-Zustand für Live-Übersetzung bei Sprachwechsel
  let inputBadgeReason = 'disconnected';
  let outputBadgeReason = 'disconnected';
  let statusState = { key: 'bridge.statusReady', params: {} };
  let wakeLockState = { active: false, noteKey: null };
  let envWarningKey = null;

  const activeNotes = new Map();

  const el = {
    envWarning: document.getElementById('env-warning'),
    envWarningText: document.getElementById('env-warning-text'),
    btnStart: document.getElementById('btn-start'),
    btnWakeLock: document.getElementById('btn-wakelock'),
    wakeLockNote: document.getElementById('wakelock-note'),
    bridgeStatus: document.getElementById('bridge-status'),
    msgCount: document.getElementById('msg-count'),
    ledIn: document.getElementById('led-in'),
    ledOut: document.getElementById('led-out'),
    chkAutoReconnect: document.getElementById('chk-autoreconnect'),
    selectInput: document.getElementById('select-input'),
    selectOutput: document.getElementById('select-output'),
    inputMatchBadge: document.getElementById('input-match-badge'),
    outputMatchBadge: document.getElementById('output-match-badge'),
    selectChannel: document.getElementById('select-channel'),
    btnOctDown: document.getElementById('btn-oct-down'),
    btnOctUp: document.getElementById('btn-oct-up'),
    octaveReadout: document.getElementById('octave-readout'),
    chkPitchBend: document.getElementById('chk-pitchbend'),
    chkCC: document.getElementById('chk-cc'),
    btnTestNote: document.getElementById('btn-test-note'),
    btnPanic: document.getElementById('btn-panic'),
    btnClearLog: document.getElementById('btn-clear-log'),
    midiLog: document.getElementById('midi-log')
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_SETTINGS };
      return sanitizeSettings(JSON.parse(raw));
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  const settings = loadSettings();

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignorieren, falls Speicher gesperrt oder voll ist
    }
  }

  function translateBadge(reason) {
    switch (reason) {
      case 'auto':
        return t('bridge.badgeAuto');
      case 'gemerkt':
      case 'saved':
        return t('bridge.badgeSaved');
      case 'manuell':
      case 'manual':
        return t('bridge.badgeManual');
      case 'aktiv':
      case 'active':
        return t('bridge.badgeActive');
      default:
        return t('bridge.badgeDisconnected');
    }
  }

  function setStatus(key, params = {}) {
    statusState = { key, params };
    el.bridgeStatus.textContent = t(key, params);
  }

  function renderStartButton() {
    el.btnStart.textContent = midiAccess ? t('bridge.btnRescan') : t('bridge.btnStart');
  }

  function initChannelSelect() {
    const currentVal = settings.targetChannel;
    el.selectChannel.innerHTML = '';

    const origOpt = document.createElement('option');
    origOpt.value = 'original';
    origOpt.textContent = t('bridge.channelOriginal');
    el.selectChannel.appendChild(origOpt);

    for (let ch = 1; ch <= 16; ch += 1) {
      const opt = document.createElement('option');
      opt.value = String(ch);
      opt.textContent = t('bridge.channelNum', { num: ch });
      el.selectChannel.appendChild(opt);
    }

    el.selectChannel.value = currentVal;
  }

  function syncSettingsUI() {
    el.selectChannel.value = settings.targetChannel;
    el.octaveReadout.textContent = settings.octave > 0 ? `+${settings.octave}` : String(settings.octave);
    el.chkPitchBend.checked = settings.passPitchBend;
    el.chkCC.checked = settings.passCC;
    el.chkAutoReconnect.checked = settings.autoReconnect;
  }

  function renderEnvWarning() {
    if (!envWarningKey) {
      el.envWarning.classList.add('is-hidden');
      return;
    }
    el.envWarning.classList.remove('is-hidden');
    el.envWarningText.textContent = t(envWarningKey);
  }

  function checkEnvironment() {
    const isLocalhost = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
    const secureOk = window.isSecureContext || isLocalhost;
    const midiOk = typeof navigator.requestMIDIAccess === 'function';

    if (!secureOk) {
      envWarningKey = 'bridge.envWarningInsecure';
      renderEnvWarning();
      return false;
    }

    if (!midiOk) {
      envWarningKey = 'bridge.envWarningUnsupported';
      renderEnvWarning();
      return false;
    }

    envWarningKey = null;
    renderEnvWarning();
    return true;
  }

  function pulseLed(which) {
    const isIn = which === 'in';
    const node = isIn ? el.ledIn : el.ledOut;
    const activeClass = isIn ? 'is-in-active' : 'is-out-active';
    node.classList.add(activeClass);

    if (isIn) {
      clearTimeout(ledInTimer);
      ledInTimer = setTimeout(() => {
        node.classList.remove(activeClass);
      }, 95);
    } else {
      clearTimeout(ledOutTimer);
      ledOutTimer = setTimeout(() => {
        node.classList.remove(activeClass);
      }, 95);
    }
  }

  function appendLog(label, detail, accent = false) {
    if (el.midiLog.firstElementChild && el.midiLog.firstElementChild.dataset.placeholder === '1') {
      el.midiLog.innerHTML = '';
    }
    const now = new Date();
    const ts = now.toTimeString().slice(0, 8);
    const row = document.createElement('div');
    row.className = 'midi-log__row';

    const left = document.createElement('span');
    left.className = accent ? 'midi-log__detail is-accent' : 'midi-log__detail';
    left.textContent = `${label} · ${detail}`;

    const right = document.createElement('span');
    right.className = 'midi-log__ts tabular';
    right.textContent = ts;

    row.append(left, right);
    el.midiLog.prepend(row);

    while (el.midiLog.children.length > MAX_LOG_ROWS) {
      el.midiLog.removeChild(el.midiLog.lastElementChild);
    }
  }

  function resetLogPlaceholder() {
    el.midiLog.innerHTML = '';
    const empty = document.createElement('div');
    empty.dataset.placeholder = '1';
    empty.className = 'midi-log__empty';
    empty.textContent = t('bridge.logEmpty');
    el.midiLog.appendChild(empty);
  }

  function sendToOutput(bytes) {
    if (!activeOutput) return;
    try {
      activeOutput.send(bytes);
      forwardedCount += 1;
      el.msgCount.textContent = String(forwardedCount);
      pulseLed('out');
    } catch (err) {
      setStatus('bridge.statusSendError', { error: err.message || String(err) });
    }
  }

  function handleMidiMessage(event) {
    const data = event.data;
    if (!data || data.length === 0) return;
    pulseLed('in');

    const { sends, logs } = processMidiMessage(data, settings, activeNotes);
    for (const bytes of sends) {
      sendToOutput(bytes);
    }
    for (const entry of logs) {
      appendLog(entry.label, entry.detail, entry.accent);
    }
  }

  function renderPortBadges() {
    el.inputMatchBadge.textContent = translateBadge(inputBadgeReason);
    el.outputMatchBadge.textContent = translateBadge(outputBadgeReason);
  }

  function attachInput(port, reason) {
    if (activeInput && activeInput !== port) {
      activeInput.onmidimessage = null;
    }
    activeInput = port || null;
    if (activeInput) {
      activeInput.onmidimessage = handleMidiMessage;
      el.selectInput.value = activeInput.id;
      inputBadgeReason = reason || 'active';
    } else {
      el.selectInput.value = '';
      inputBadgeReason = 'disconnected';
    }
    renderPortBadges();
  }

  function attachOutput(port, reason) {
    activeOutput = port || null;
    if (activeOutput) {
      el.selectOutput.value = activeOutput.id;
      outputBadgeReason = reason || 'active';
    } else {
      el.selectOutput.value = '';
      outputBadgeReason = 'disconnected';
    }
    renderPortBadges();
  }

  function updateEmptyPortOptions() {
    const firstIn = el.selectInput.querySelector('option[value=""]');
    if (firstIn) firstIn.textContent = t('bridge.noInputOption');
    const firstOut = el.selectOutput.querySelector('option[value=""]');
    if (firstOut) firstOut.textContent = t('bridge.noOutputOption');
  }

  function refreshPorts(allowAutoMatch) {
    if (!midiAccess) return;

    const inputs = Array.from(midiAccess.inputs.values());
    const outputs = Array.from(midiAccess.outputs.values());

    el.selectInput.innerHTML = '';
    const emptyIn = document.createElement('option');
    emptyIn.value = '';
    emptyIn.textContent = t('bridge.noInputOption');
    el.selectInput.appendChild(emptyIn);
    for (const inp of inputs) {
      const opt = document.createElement('option');
      opt.value = inp.id;
      opt.textContent = inp.name || `Input ${inp.id}`;
      el.selectInput.appendChild(opt);
    }

    el.selectOutput.innerHTML = '';
    const emptyOut = document.createElement('option');
    emptyOut.value = '';
    emptyOut.textContent = t('bridge.noOutputOption');
    el.selectOutput.appendChild(emptyOut);
    for (const out of outputs) {
      const opt = document.createElement('option');
      opt.value = out.id;
      opt.textContent = out.name || `Output ${out.id}`;
      el.selectOutput.appendChild(opt);
    }

    const inputStillPresent = activeInput && inputs.some((p) => p.id === activeInput.id);
    const outputStillPresent = activeOutput && outputs.some((p) => p.id === activeOutput.id);

    if (inputStillPresent) {
      attachInput(activeInput, inputBadgeReason);
    } else if (allowAutoMatch) {
      const match = findBestPort(inputs, settings.inputName, TOUCHME_REGEX);
      attachInput(match.port, match.reason);
    } else {
      attachInput(null, '');
    }

    if (outputStillPresent) {
      attachOutput(activeOutput, outputBadgeReason);
    } else if (allowAutoMatch) {
      const match = findBestPort(outputs, settings.outputName, EP133_REGEX);
      attachOutput(match.port, match.reason);
    } else {
      attachOutput(null, '');
    }

    updateBridgeStatus();
  }

  function updateBridgeStatus() {
    if (!midiAccess) {
      setStatus('bridge.statusReady');
      return;
    }
    if (activeInput && activeOutput) {
      setStatus('bridge.statusConnected', {
        input: activeInput.name || 'Input',
        output: activeOutput.name || 'Output'
      });
      return;
    }
    if (!activeInput && !activeOutput) {
      setStatus('bridge.statusWaitingBoth');
      return;
    }
    if (!activeInput) {
      setStatus('bridge.statusWaitingInput');
      return;
    }
    setStatus('bridge.statusWaitingOutput');
  }

  async function startMidi() {
    if (!checkEnvironment()) return;

    el.btnStart.disabled = true;
    setStatus('bridge.statusRequesting');

    try {
      midiAccess = await navigator.requestMIDIAccess({ sysex: false });
      midiAccess.onstatechange = (ev) => {
        const port = ev.port;
        if (port) {
          appendLog(
            port.state === 'connected' ? 'USB +' : 'USB −',
            `${port.type.toUpperCase()}: ${port.name || port.id}`
          );
        }
        refreshPorts(settings.autoReconnect);
      };

      refreshPorts(true);
      renderStartButton();
    } catch (err) {
      setStatus('bridge.statusMidiError', { error: err.message || String(err) });
    } finally {
      el.btnStart.disabled = false;
    }
  }

  function triggerPanic() {
    if (!activeOutput) {
      setStatus('bridge.statusNoOutput');
      return;
    }

    for (const tracked of activeNotes.values()) {
      sendToOutput([0x80 | tracked.channel, tracked.note, 0]);
    }
    activeNotes.clear();

    for (let ch = 0; ch < 16; ch += 1) {
      sendToOutput([0xb0 | ch, 123, 0]); // All Notes Off
      sendToOutput([0xb0 | ch, 120, 0]); // All Sound Off
    }
    appendLog('PANIC', t('bridge.panicLogDetail'), true);
  }

  function sendTestNote() {
    if (!activeOutput) {
      setStatus('bridge.statusNoOutput');
      return;
    }
    const ch = resolveOutputChannel(0, settings.targetChannel);
    const note = clampMidiNote(48 + settings.octave * 12);
    sendToOutput([0x90 | ch, note, 108]);
    appendLog('TEST ON', `${formatNoteName(note)} · CH ${ch + 1}`, true);

    setTimeout(() => {
      sendToOutput([0x80 | ch, note, 0]);
      appendLog('TEST OFF', `${formatNoteName(note)} · CH ${ch + 1}`);
    }, 220);
  }

  function renderWakeLockUI() {
    const { active, noteKey } = wakeLockState;
    el.btnWakeLock.setAttribute('aria-pressed', active ? 'true' : 'false');
    el.btnWakeLock.textContent = active ? t('bridge.wakeLockOn') : t('bridge.wakeLockOff');
    el.btnWakeLock.classList.toggle('btn-ink', active);
    el.btnWakeLock.classList.toggle('btn-well', !active);

    if (noteKey) {
      el.wakeLockNote.textContent = t(noteKey);
      el.wakeLockNote.classList.remove('is-hidden');
    } else {
      el.wakeLockNote.classList.add('is-hidden');
    }
  }

  function updateWakeLockUI(active, noteKey = null) {
    wakeLockState = { active, noteKey };
    renderWakeLockUI();
  }

  async function requestWakeLock() {
    if (!('wakeLock' in navigator) || typeof navigator.wakeLock.request !== 'function') {
      wakeLockWanted = false;
      updateWakeLockUI(false, 'bridge.wakeLockUnsupported');
      return;
    }
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
        if (!wakeLockWanted) {
          updateWakeLockUI(false);
        }
      });
      updateWakeLockUI(true);
    } catch {
      wakeLockWanted = false;
      updateWakeLockUI(false, 'bridge.wakeLockDenied');
    }
  }

  async function toggleWakeLock() {
    if (wakeLockWanted) {
      wakeLockWanted = false;
      if (wakeLockSentinel) {
        try {
          await wakeLockSentinel.release();
        } catch {
          // Ignorieren
        }
        wakeLockSentinel = null;
      }
      updateWakeLockUI(false);
      return;
    }
    wakeLockWanted = true;
    await requestWakeLock();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && wakeLockWanted && !wakeLockSentinel) {
      requestWakeLock();
    }
  });

  el.btnStart.addEventListener('click', () => {
    if (!midiAccess) {
      startMidi();
    } else {
      refreshPorts(true);
    }
  });

  el.btnWakeLock.addEventListener('click', toggleWakeLock);

  el.selectInput.addEventListener('change', () => {
    if (!midiAccess) return;
    const port = midiAccess.inputs.get(el.selectInput.value) || null;
    attachInput(port, port ? 'manual' : '');
    settings.inputName = port ? (port.name || '') : '';
    saveSettings();
    updateBridgeStatus();
  });

  el.selectOutput.addEventListener('change', () => {
    if (!midiAccess) return;
    const port = midiAccess.outputs.get(el.selectOutput.value) || null;
    attachOutput(port, port ? 'manual' : '');
    settings.outputName = port ? (port.name || '') : '';
    saveSettings();
    updateBridgeStatus();
  });

  el.selectChannel.addEventListener('change', () => {
    settings.targetChannel = el.selectChannel.value;
    saveSettings();
  });

  el.btnOctDown.addEventListener('click', () => {
    settings.octave = Math.max(-3, settings.octave - 1);
    syncSettingsUI();
    saveSettings();
  });

  el.btnOctUp.addEventListener('click', () => {
    settings.octave = Math.min(3, settings.octave + 1);
    syncSettingsUI();
    saveSettings();
  });

  el.chkPitchBend.addEventListener('change', () => {
    settings.passPitchBend = el.chkPitchBend.checked;
    saveSettings();
  });

  el.chkCC.addEventListener('change', () => {
    settings.passCC = el.chkCC.checked;
    saveSettings();
  });

  el.chkAutoReconnect.addEventListener('change', () => {
    settings.autoReconnect = el.chkAutoReconnect.checked;
    saveSettings();
  });

  el.btnTestNote.addEventListener('click', sendTestNote);
  el.btnPanic.addEventListener('click', triggerPanic);
  el.btnClearLog.addEventListener('click', resetLogPlaceholder);

  // Alle dynamischen Texte bei Sprachwechsel sofort aktualisieren
  onLanguageChange(() => {
    initChannelSelect();
    updateEmptyPortOptions();
    renderStartButton();
    renderPortBadges();
    renderWakeLockUI();
    renderEnvWarning();
    el.bridgeStatus.textContent = t(statusState.key, statusState.params);
    if (el.midiLog.firstElementChild && el.midiLog.firstElementChild.dataset.placeholder === '1') {
      el.midiLog.firstElementChild.textContent = t('bridge.logEmpty');
    }
  });

  initChannelSelect();
  syncSettingsUI();
  renderStartButton();
  renderPortBadges();
  renderWakeLockUI();
  resetLogPlaceholder();
  checkEnvironment();
}
