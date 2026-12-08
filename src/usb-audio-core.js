// Reine, DOM-freie Logik für den EP-133 USB-Audio Live-Send Modus (Browser + Node-Tests)

import {
  sliceChannels,
  downmixToMono,
  applyFadesToChannels,
  normalizeChannels
} from './wav-zip.js';

export const EP133_AUDIO_OUTPUT_REGEX = /ep[\s-]*133|k\.?o\.?\s*(ii|2)|teenage\s*engineering/i;

/**
 * Bereitet einen Audio-Ausschnitt exakt wie für den Export auf:
 * Zuschnitt -> optional Mono-Downmix -> optional Fade-In / Fade-Out -> optional Normalisierung (-0.3 dBFS).
 * Gibt Float32Array[] zurück.
 */
export function prepareSliceChannelsForLiveSend(
  channels,
  sampleRate,
  startSec,
  endSec,
  { mono = false, fadeInMs = 0, fadeOutMs = 0, normalize = false } = {}
) {
  if (!Array.isArray(channels) || channels.length === 0) {
    return [];
  }
  if (!Number.isFinite(sampleRate) || sampleRate <= 0) {
    return [];
  }

  const totalFrames = channels[0]?.length || 0;
  if (totalFrames === 0) {
    return channels.map(() => new Float32Array(0));
  }

  const safeStart = Number.isFinite(startSec) ? startSec : 0;
  const safeEnd = Number.isFinite(endSec) ? endSec : totalFrames / sampleRate;
  const sIdx = Math.max(0, Math.min(totalFrames, Math.floor(safeStart * sampleRate)));
  const eIdx = Math.max(sIdx, Math.min(totalFrames, Math.ceil(safeEnd * sampleRate)));

  let processed = sliceChannels(channels, sIdx, eIdx);

  if (mono && processed.length > 1) {
    processed = [downmixToMono(processed)];
  }

  const safeFadeIn = Math.max(0, Number(fadeInMs) || 0);
  const safeFadeOut = Math.max(0, Number(fadeOutMs) || 0);
  if ((safeFadeIn > 0 || safeFadeOut > 0) && processed[0]?.length > 0) {
    processed = applyFadesToChannels(processed, sampleRate, safeFadeIn, safeFadeOut);
  }

  if (normalize && processed[0]?.length > 0) {
    processed = normalizeChannels(processed, -0.3);
  }

  return processed;
}

/**
 * Erzeugt einen sauberen, klickfreien Sinus-Testton (Standard: -6 dBFS, 440 Hz, 0.75 s)
 * zum Einpegeln am EP-133 USB-Audio-Eingang.
 */
export function generateCalibrationTone(
  sampleRate,
  { durationSec = 0.75, freqHz = 440, gainDb = -6, fadeMs = 12 } = {}
) {
  if (!Number.isFinite(sampleRate) || sampleRate <= 0) {
    return new Float32Array(0);
  }
  const safeDuration = Number.isFinite(durationSec) && durationSec > 0 ? durationSec : 0.75;
  const safeFreq = Number.isFinite(freqHz) && freqHz > 0 ? freqHz : 440;
  const safeGainDb = Number.isFinite(gainDb) ? gainDb : -6;
  const safeFadeMs = Math.max(0, Number.isFinite(fadeMs) ? fadeMs : 12);

  const numSamples = Math.max(1, Math.round(sampleRate * safeDuration));
  const amplitude = Math.min(1, Math.pow(10, safeGainDb / 20));
  const raw = new Float32Array(numSamples);

  const angularStep = (2 * Math.PI * safeFreq) / sampleRate;
  for (let i = 0; i < numSamples; i += 1) {
    const val = Math.sin(angularStep * i) * amplitude;
    raw[i] = Number.isFinite(val) ? Math.max(-1, Math.min(1, val)) : 0;
  }

  if (safeFadeMs <= 0 || numSamples < 2) {
    return raw;
  }

  const maxFadeMs = (safeDuration * 1000) / 2;
  const clampedFadeMs = Math.min(safeFadeMs, maxFadeMs);
  const faded = applyFadesToChannels([raw], sampleRate, clampedFadeMs, clampedFadeMs)[0];

  // Start- und End-Sample garantieren 0 (absolut klickfrei)
  faded[0] = 0;
  faded[faded.length - 1] = 0;

  return faded;
}

/**
 * Sucht in einer Liste von Audio-Geräten ({ deviceId, kind, label }) nach dem EP-133 K.O. II.
 */
export function findPreferredEp133Output(devices) {
  if (!devices || typeof devices[Symbol.iterator] !== 'function') {
    return null;
  }
  let virtualFallback = null;
  for (const device of devices) {
    if (!device || device.kind !== 'audiooutput') continue;
    if (typeof device.deviceId !== 'string' || device.deviceId.length === 0) continue;
    const label = typeof device.label === 'string' ? device.label : '';
    if (!EP133_AUDIO_OUTPUT_REGEX.test(label)) continue;

    if (device.deviceId === 'default' || device.deviceId === 'communications') {
      if (!virtualFallback) {
        virtualFallback = device;
      }
      continue;
    }
    return device;
  }
  return virtualFallback;
}

/**
 * Prüft, ob der virtuelle System-Standard-Ausgang ('default') auf den EP-133 zeigt
 * (anhand des Labels oder einer übereinstimmenden groupId).
 */
export function isDefaultOutputEp133(devices) {
  if (!devices || typeof devices[Symbol.iterator] !== 'function') {
    return false;
  }
  const list = Array.from(devices);
  const defaultDev = list.find(
    (d) => d && d.kind === 'audiooutput' && d.deviceId === 'default'
  );
  if (!defaultDev) return false;

  const defLabel = typeof defaultDev.label === 'string' ? defaultDev.label : '';
  if (EP133_AUDIO_OUTPUT_REGEX.test(defLabel)) {
    return true;
  }

  if (
    typeof defaultDev.groupId === 'string' &&
    defaultDev.groupId.length > 0 &&
    defaultDev.groupId !== 'default'
  ) {
    for (const dev of list) {
      if (!dev || dev.kind !== 'audiooutput' || dev.deviceId === 'default') continue;
      const label = typeof dev.label === 'string' ? dev.label : '';
      if (dev.groupId === defaultDev.groupId && EP133_AUDIO_OUTPUT_REGEX.test(label)) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Sucht einen konkreten Audio-Ausgang, der NICHT der EP-133 ist (z. B. Lautsprecher/Kopfhörer),
 * damit das Vorhören automatisch am EP-133 vorbeigeroutet werden kann, wenn das OS den EP-133
 * als System-Standard gewählt hat.
 */
export function findNonEp133Output(devices) {
  if (!devices || typeof devices[Symbol.iterator] !== 'function') {
    return null;
  }
  const list = Array.from(devices);
  const epGroupIds = new Set();
  for (const device of list) {
    if (!device || device.kind !== 'audiooutput') continue;
    const label = typeof device.label === 'string' ? device.label : '';
    if (
      EP133_AUDIO_OUTPUT_REGEX.test(label) &&
      typeof device.groupId === 'string' &&
      device.groupId.length > 0 &&
      device.groupId !== 'default'
    ) {
      epGroupIds.add(device.groupId);
    }
  }

  let unlabeledFallback = null;
  for (const device of list) {
    if (!device || device.kind !== 'audiooutput') continue;
    if (typeof device.deviceId !== 'string' || device.deviceId.length === 0) continue;
    if (device.deviceId === 'default' || device.deviceId === 'communications') continue;

    const label = typeof device.label === 'string' ? device.label : '';
    if (EP133_AUDIO_OUTPUT_REGEX.test(label)) continue;
    if (typeof device.groupId === 'string' && epGroupIds.has(device.groupId)) continue;

    if (label.trim().length > 0) {
      return device;
    }
    if (!unlabeledFallback) {
      unlabeledFallback = device;
    }
  }
  return unlabeledFallback;
}

/**
 * Ermittelt den nächsten noch nicht gesendeten Slice-Index für den Kit-Assistenten.
 * Sucht ab (currentIndex + 1) im Kreis; gibt -1 zurück, wenn alle Slices gesendet wurden.
 */
export function getNextUnsentSliceIndex(totalSlices, currentIndex, sentSet) {
  if (!Number.isInteger(totalSlices) || totalSlices <= 0) {
    return -1;
  }

  const isSent = (idx) => {
    if (!sentSet) return false;
    if (typeof sentSet.has === 'function') return sentSet.has(idx);
    if (Array.isArray(sentSet)) return sentSet.includes(idx);
    return false;
  };

  const start =
    Number.isInteger(currentIndex) && currentIndex >= 0
      ? (currentIndex + 1) % totalSlices
      : 0;

  for (let offset = 0; offset < totalSlices; offset += 1) {
    const idx = (start + offset) % totalSlices;
    if (!isSent(idx)) {
      return idx;
    }
  }

  return -1;
}
