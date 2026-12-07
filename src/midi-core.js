// Reine MIDI-Bridge-Logik ohne DOM-Abhängigkeit

export const STORAGE_KEY = 'touchme_ep133_bridge_v1';

export const DEFAULT_SETTINGS = {
  inputName: '',
  outputName: '',
  targetChannel: 'original', // 'original' oder '1'..'16'
  octave: 0,                 // -3..+3
  passPitchBend: true,
  passCC: true,
  autoReconnect: true
};

export const TOUCHME_REGEX = /touch\s*me|playtronica/i;
export const EP133_REGEX = /ep[\s-]*133|k\.?o\.?\s*(ii|2)|teenage\s*engineering/i;
export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function sanitizeSettings(parsed) {
  if (!parsed || typeof parsed !== 'object') {
    return { ...DEFAULT_SETTINGS };
  }
  const octave = Math.max(-3, Math.min(3, Math.trunc(Number(parsed.octave) || 0)));
  const chNum = Number(parsed.targetChannel);
  const targetChannel =
    parsed.targetChannel === 'original' || (Number.isInteger(chNum) && chNum >= 1 && chNum <= 16)
      ? String(parsed.targetChannel)
      : 'original';

  return {
    inputName: typeof parsed.inputName === 'string' ? parsed.inputName : '',
    outputName: typeof parsed.outputName === 'string' ? parsed.outputName : '',
    targetChannel,
    octave,
    passPitchBend: parsed.passPitchBend !== false,
    passCC: parsed.passCC !== false,
    autoReconnect: parsed.autoReconnect !== false
  };
}

export function formatNoteName(note) {
  const clamped = clampMidiNote(note);
  const name = NOTE_NAMES[clamped % 12];
  const octave = Math.floor(clamped / 12) - 1;
  return `${name}${octave} (${clamped})`;
}

export function clampMidiNote(note) {
  return Math.max(0, Math.min(127, Math.round(note)));
}

export function resolveOutputChannel(rawChannel, targetChannel) {
  if (targetChannel === 'original') return rawChannel & 0x0f;
  return Math.max(0, Math.min(15, Number(targetChannel) - 1));
}

export function findBestPort(ports, savedName, regex) {
  if (savedName) {
    const exact = ports.find((p) => (p.name || '') === savedName);
    if (exact) return { port: exact, reason: 'gemerkt' };
  }
  const byRegex = ports.find((p) => regex.test(`${p.name || ''} ${p.manufacturer || ''}`));
  if (byRegex) return { port: byRegex, reason: 'auto' };
  return { port: null, reason: '' };
}

/**
 * Verarbeitet eine rohe MIDI-Nachricht rein funktional.
 * Gibt eine Liste von Ausgangs-MIDI-Paketen und Log-Einträgen zurück.
 */
export function processMidiMessage(data, settings, activeNotes) {
  const sends = [];
  const logs = [];

  if (!data || data.length === 0) {
    return { sends, logs };
  }

  const status = data[0];
  // System-Realtime/SysEx unverändert ignorieren
  if (status >= 0xf0) {
    return { sends, logs };
  }

  const type = status & 0xf0;
  const rawChannel = status & 0x0f;
  const outChannel = resolveOutputChannel(rawChannel, settings.targetChannel);
  const chDisplay = outChannel + 1;

  // Note On (0x90) und Note Off (0x80)
  if ((type === 0x90 || type === 0x80) && data.length >= 3) {
    const rawNote = data[1] & 0x7f;
    const velocity = data[2] & 0x7f;
    const key = `${rawChannel}:${rawNote}`;
    const isNoteOff = type === 0x80 || velocity === 0;

    if (isNoteOff) {
      const tracked = activeNotes.get(key);
      const targetNote = tracked ? tracked.note : clampMidiNote(rawNote + settings.octave * 12);
      const targetCh = tracked ? tracked.channel : outChannel;
      activeNotes.delete(key);

      sends.push([0x80 | targetCh, targetNote, velocity]);
      logs.push({ label: 'NOTE OFF', detail: `${formatNoteName(targetNote)} · CH ${targetCh + 1}`, accent: false });
      return { sends, logs };
    }

    const prev = activeNotes.get(key);
    if (prev) {
      sends.push([0x80 | prev.channel, prev.note, 0]);
    }

    const shiftedNote = clampMidiNote(rawNote + settings.octave * 12);
    activeNotes.set(key, { channel: outChannel, note: shiftedNote });

    sends.push([0x90 | outChannel, shiftedNote, velocity]);
    logs.push({ label: 'NOTE ON', detail: `${formatNoteName(shiftedNote)} · v${velocity} · CH ${chDisplay}`, accent: true });
    return { sends, logs };
  }

  // Control Change (0xB0)
  if (type === 0xb0 && data.length >= 3) {
    if (!settings.passCC) return { sends, logs };
    const ccNum = data[1] & 0x7f;
    const ccVal = data[2] & 0x7f;
    sends.push([0xb0 | outChannel, ccNum, ccVal]);
    logs.push({ label: 'CC', detail: `#${ccNum} = ${ccVal} · CH ${chDisplay}`, accent: false });
    return { sends, logs };
  }

  // Pitch Bend (0xE0)
  if (type === 0xe0 && data.length >= 3) {
    if (!settings.passPitchBend) return { sends, logs };
    const lsb = data[1] & 0x7f;
    const msb = data[2] & 0x7f;
    const bend14 = ((msb << 7) | lsb) - 8192;
    sends.push([0xe0 | outChannel, lsb, msb]);
    logs.push({ label: 'PITCH', detail: `${bend14 >= 0 ? '+' : ''}${bend14} · CH ${chDisplay}`, accent: false });
    return { sends, logs };
  }

  // Übrige Channel-Messages
  const outBytes = Array.from(data);
  outBytes[0] = type | outChannel;
  sends.push(outBytes);
  return { sends, logs };
}
