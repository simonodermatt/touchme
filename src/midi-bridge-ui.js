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

  function initChannelSelect() {
    for (let ch = 1; ch <= 16; ch += 1) {
      const opt = document.createElement('option');
      opt.value = String(ch);
      opt.textContent = `Kanal ${ch}`;
      el.selectChannel.appendChild(opt);
    }
  }

  function syncSettingsUI() {
    el.selectChannel.value = settings.targetChannel;
    el.octaveReadout.textContent = settings.octave > 0 ? `+${settings.octave}` : String(settings.octave);
    el.chkPitchBend.checked = settings.passPitchBend;
    el.chkCC.checked = settings.passCC;
    el.chkAutoReconnect.checked = settings.autoReconnect;
  }

  function checkEnvironment() {
    const isLocalhost = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
    const secureOk = window.isSecureContext || isLocalhost;
    const midiOk = typeof navigator.requestMIDIAccess === 'function';

    if (!secureOk) {
      el.envWarning.classList.remove('hidden');
      el.envWarningText.textContent =
        'Web MIDI braucht HTTPS oder localhost. Öffne diese Datei nicht über file:// oder unverschlüsseltes HTTP, sondern über HTTPS (z. B. GitHub Pages) oder einen lokalen Server.';
      return false;
    }

    if (!midiOk) {
      el.envWarning.classList.remove('hidden');
      el.envWarningText.textContent =
        'Dieser Browser unterstützt Web MIDI nicht. Auf Android funktioniert es am zuverlässigsten in Google Chrome.';
      return false;
    }

    el.envWarning.classList.add('hidden');
    return true;
  }

  function pulseLed(which) {
    const isIn = which === 'in';
    const node = isIn ? el.ledIn : el.ledOut;
    const activeClass = isIn ? 'bg-signal' : 'bg-ok';
    node.classList.remove('bg-ink/25');
    node.classList.add(activeClass);

    if (isIn) {
      clearTimeout(ledInTimer);
      ledInTimer = setTimeout(() => {
        node.classList.remove(activeClass);
        node.classList.add('bg-ink/25');
      }, 95);
    } else {
      clearTimeout(ledOutTimer);
      ledOutTimer = setTimeout(() => {
        node.classList.remove(activeClass);
        node.classList.add('bg-ink/25');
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
    row.className = 'flex items-baseline justify-between gap-2 border-b border-chassis/10 pb-1';

    const left = document.createElement('span');
    left.className = accent ? 'text-signal font-semibold' : 'text-chassis';
    left.textContent = `${label} · ${detail}`;

    const right = document.createElement('span');
    right.className = 'text-chassis/50 text-[10px] shrink-0 tabular-nums';
    right.textContent = ts;

    row.append(left, right);
    el.midiLog.prepend(row);

    while (el.midiLog.children.length > MAX_LOG_ROWS) {
      el.midiLog.removeChild(el.midiLog.lastElementChild);
    }
  }

  function resetLogPlaceholder() {
    el.midiLog.innerHTML = '<div data-placeholder="1" class="text-chassis/60">Noch keine MIDI-Signale.</div>';
  }

  function sendToOutput(bytes) {
    if (!activeOutput) return;
    try {
      activeOutput.send(bytes);
      forwardedCount += 1;
      el.msgCount.textContent = String(forwardedCount);
      pulseLed('out');
    } catch (err) {
      el.bridgeStatus.textContent = `Sendefehler: ${err.message || err}`;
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

  function attachInput(port, badgeText) {
    if (activeInput && activeInput !== port) {
      activeInput.onmidimessage = null;
    }
    activeInput = port || null;
    if (activeInput) {
      activeInput.onmidimessage = handleMidiMessage;
      el.selectInput.value = activeInput.id;
      el.inputMatchBadge.textContent = badgeText || 'aktiv';
    } else {
      el.selectInput.value = '';
      el.inputMatchBadge.textContent = 'nicht verbunden';
    }
  }

  function attachOutput(port, badgeText) {
    activeOutput = port || null;
    if (activeOutput) {
      el.selectOutput.value = activeOutput.id;
      el.outputMatchBadge.textContent = badgeText || 'aktiv';
    } else {
      el.selectOutput.value = '';
      el.outputMatchBadge.textContent = 'nicht verbunden';
    }
  }

  function refreshPorts(allowAutoMatch) {
    if (!midiAccess) return;

    const inputs = Array.from(midiAccess.inputs.values());
    const outputs = Array.from(midiAccess.outputs.values());

    el.selectInput.innerHTML = '<option value="">— Kein MIDI-Input —</option>';
    for (const inp of inputs) {
      const opt = document.createElement('option');
      opt.value = inp.id;
      opt.textContent = inp.name || `Input ${inp.id}`;
      el.selectInput.appendChild(opt);
    }

    el.selectOutput.innerHTML = '<option value="">— Kein MIDI-Output —</option>';
    for (const out of outputs) {
      const opt = document.createElement('option');
      opt.value = out.id;
      opt.textContent = out.name || `Output ${out.id}`;
      el.selectOutput.appendChild(opt);
    }

    const inputStillPresent = activeInput && inputs.some((p) => p.id === activeInput.id);
    const outputStillPresent = activeOutput && outputs.some((p) => p.id === activeOutput.id);

    if (inputStillPresent) {
      attachInput(activeInput, el.inputMatchBadge.textContent);
    } else if (allowAutoMatch) {
      const match = findBestPort(inputs, settings.inputName, TOUCHME_REGEX);
      attachInput(match.port, match.reason);
    } else {
      attachInput(null, '');
    }

    if (outputStillPresent) {
      attachOutput(activeOutput, el.outputMatchBadge.textContent);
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
      el.bridgeStatus.textContent = 'Bereit. Tippe auf „MIDI starten“.';
      return;
    }
    if (activeInput && activeOutput) {
      el.bridgeStatus.textContent = `Verbunden: ${activeInput.name || 'Input'} → ${activeOutput.name || 'Output'}`;
      return;
    }
    if (!activeInput && !activeOutput) {
      el.bridgeStatus.textContent = 'Warte auf TouchMe und EP-133 am USB-Hub …';
      return;
    }
    if (!activeInput) {
      el.bridgeStatus.textContent = 'Output bereit. TouchMe (Input) fehlt noch.';
      return;
    }
    el.bridgeStatus.textContent = 'Input bereit. EP-133 (Output) fehlt noch.';
  }

  async function startMidi() {
    if (!checkEnvironment()) return;

    el.btnStart.disabled = true;
    el.bridgeStatus.textContent = 'Frage USB-MIDI-Zugriff an …';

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
      el.btnStart.textContent = 'Ports neu scannen';
    } catch (err) {
      el.bridgeStatus.textContent = `MIDI-Zugriff fehlgeschlagen: ${err.message || err}`;
    } finally {
      el.btnStart.disabled = false;
    }
  }

  function triggerPanic() {
    if (!activeOutput) {
      el.bridgeStatus.textContent = 'Kein MIDI-Output verbunden.';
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
    appendLog('PANIC', 'CC 123 + CC 120 auf CH 1–16', true);
  }

  function sendTestNote() {
    if (!activeOutput) {
      el.bridgeStatus.textContent = 'Kein MIDI-Output verbunden.';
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

  function updateWakeLockUI(active, noteText = '') {
    el.btnWakeLock.setAttribute('aria-pressed', active ? 'true' : 'false');
    el.btnWakeLock.textContent = active ? 'Display wach: AN' : 'Display wach: AUS';
    el.btnWakeLock.classList.toggle('bg-ink', active);
    el.btnWakeLock.classList.toggle('text-chassis', active);
    el.btnWakeLock.classList.toggle('bg-well', !active);
    el.btnWakeLock.classList.toggle('text-ink', !active);

    if (noteText) {
      el.wakeLockNote.textContent = noteText;
      el.wakeLockNote.classList.remove('hidden');
    } else {
      el.wakeLockNote.classList.add('hidden');
    }
  }

  async function requestWakeLock() {
    if (!('wakeLock' in navigator) || typeof navigator.wakeLock.request !== 'function') {
      wakeLockWanted = false;
      updateWakeLockUI(false, 'Wake Lock wird hier nicht unterstützt — Display-Timeout in Android hochsetzen.');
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
      updateWakeLockUI(false, 'Wake Lock abgelehnt (z. B. Energiesparmodus). Display-Timeout manuell erhöhen.');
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
    attachInput(port, port ? 'manuell' : '');
    settings.inputName = port ? (port.name || '') : '';
    saveSettings();
    updateBridgeStatus();
  });

  el.selectOutput.addEventListener('change', () => {
    if (!midiAccess) return;
    const port = midiAccess.outputs.get(el.selectOutput.value) || null;
    attachOutput(port, port ? 'manuell' : '');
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

  initChannelSelect();
  syncSettingsUI();
  resetLogPlaceholder();
  checkEnvironment();
}
