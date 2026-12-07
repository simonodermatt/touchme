// Reine Audio-Verarbeitungs-, WAV-Encoding- und ZIP-Archiv-Logik (keine DOM-Abhängigkeit)

/**
 * Mischt mehrere Kanäle (Array<Float32Array>) gleichmäßig zu einem Mono-Float32Array zusammen.
 */
export function downmixToMono(channels) {
  if (!channels || channels.length === 0) {
    return new Float32Array(0);
  }
  if (channels.length === 1) {
    return new Float32Array(channels[0]);
  }
  const len = channels[0].length;
  const mono = new Float32Array(len);
  const numCh = channels.length;
  for (let i = 0; i < len; i += 1) {
    let sum = 0;
    for (let ch = 0; ch < numCh; ch += 1) {
      sum += channels[ch][i] || 0;
    }
    mono[i] = sum / numCh;
  }
  return mono;
}

/**
 * Extrahiert einen Ausschnitt [startSample, endSample) aus den Kanälen als neue Float32Arrays.
 */
export function sliceChannels(channels, startSample, endSample) {
  const len = channels[0]?.length || 0;
  const start = Math.max(0, Math.min(len, Math.floor(startSample)));
  const end = Math.max(start, Math.min(len, Math.floor(endSample)));
  return channels.map((ch) => ch.slice(start, end));
}

/**
 * Sucht den nächsten Nulldurchgang um targetIndex innerhalb von ±maxSearchSamples.
 * Verhindert Klickgeräusche an Schnittpunkten.
 */
export function findNearestZeroCrossing(samples, targetIndex, maxSearchSamples = 256) {
  const len = samples.length;
  if (len === 0) return 0;
  const clampedTarget = Math.max(0, Math.min(len - 1, Math.round(targetIndex)));
  const maxOffset = Math.max(1, Math.floor(maxSearchSamples));

  let bestIndex = clampedTarget;
  let bestAbs = Math.abs(samples[clampedTarget]);

  for (let offset = 1; offset <= maxOffset; offset += 1) {
    const right = clampedTarget + offset;
    if (right < len) {
      const prev = samples[right - 1];
      const curr = samples[right];
      if ((prev <= 0 && curr >= 0) || (prev >= 0 && curr <= 0)) {
        return Math.abs(curr) <= Math.abs(prev) ? right : right - 1;
      }
      if (Math.abs(curr) < bestAbs) {
        bestAbs = Math.abs(curr);
        bestIndex = right;
      }
    }

    const left = clampedTarget - offset;
    if (left >= 0 && left + 1 < len) {
      const curr = samples[left];
      const next = samples[left + 1];
      if ((curr <= 0 && next >= 0) || (curr >= 0 && next <= 0)) {
        return Math.abs(curr) <= Math.abs(next) ? left : left + 1;
      }
      if (Math.abs(curr) < bestAbs) {
        bestAbs = Math.abs(curr);
        bestIndex = left;
      }
    }
  }

  return bestIndex;
}

/**
 * Wendet sanfte Fade-In- und Fade-Out-Hüllkurven (in ms) auf alle Kanäle an (gibt neue Kanäle zurück).
 */
export function applyFadesToChannels(channels, sampleRate, fadeInMs = 0, fadeOutMs = 0) {
  if (!channels || channels.length === 0) return [];
  const len = channels[0].length;
  if (len === 0) return channels.map(() => new Float32Array(0));

  const fadeInSamples = Math.min(len, Math.max(0, Math.round((fadeInMs / 1000) * sampleRate)));
  const fadeOutSamples = Math.min(len, Math.max(0, Math.round((fadeOutMs / 1000) * sampleRate)));

  return channels.map((ch) => {
    const out = new Float32Array(ch);
    for (let i = 0; i < fadeInSamples; i += 1) {
      const gain = i / fadeInSamples;
      out[i] *= gain;
    }
    for (let i = 0; i < fadeOutSamples; i += 1) {
      const idx = len - 1 - i;
      const gain = i / fadeOutSamples;
      out[idx] *= gain;
    }
    return out;
  });
}

/**
 * Normalisiert alle Kanäle gemeinsam auf ein Ziel-Peak-Level in dBFS (Standard: -0.3 dBFS).
 */
export function normalizeChannels(channels, targetDb = -0.3) {
  if (!channels || channels.length === 0) return [];
  let maxPeak = 0;
  for (const ch of channels) {
    for (let i = 0; i < ch.length; i += 1) {
      const abs = Math.abs(ch[i]);
      if (abs > maxPeak) maxPeak = abs;
    }
  }
  if (maxPeak < 1e-7) {
    return channels.map((ch) => new Float32Array(ch));
  }
  const targetPeak = Math.pow(10, targetDb / 20);
  const gain = targetPeak / maxPeak;
  return channels.map((ch) => {
    const out = new Float32Array(ch.length);
    for (let i = 0; i < ch.length; i += 1) {
      out[i] = ch[i] * gain;
    }
    return out;
  });
}

/**
 * Erzeugt eine vollständige 16-bit PCM WAV-Datei (RIFF/WAVE) als Uint8Array.
 */
export function encodeWav16BitPcm(channels, sampleRate) {
  if (!channels || channels.length === 0) {
    throw new Error('Mindestens ein Audiokanal erforderlich.');
  }
  const numChannels = channels.length;
  const numFrames = channels[0].length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataByteLength = numFrames * blockAlign;
  const totalSize = 44 + dataByteLength;

  const buffer = new ArrayBuffer(totalSize);
  const view = new DataView(buffer);

  // RIFF Header
  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeAscii(view, 8, 'WAVE');

  // fmt Chunk
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // PCM Subchunk Size
  view.setUint16(20, 1, true);  // AudioFormat = 1 (PCM)
  view.setUint16(22, numChannels, true);
  view.setUint32(24, Math.round(sampleRate), true);
  view.setUint32(28, Math.round(byteRate), true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // BitsPerSample

  // data Chunk
  writeAscii(view, 36, 'data');
  view.setUint32(40, dataByteLength, true);

  let offset = 44;
  for (let i = 0; i < numFrames; i += 1) {
    for (let ch = 0; ch < numChannels; ch += 1) {
      let s = channels[ch][i] || 0;
      if (s > 1) s = 1;
      else if (s < -1) s = -1;
      const int16 = s < 0 ? Math.round(s * 32768) : Math.round(s * 32767);
      view.setInt16(offset, Math.max(-32768, Math.min(32767, int16)), true);
      offset += 2;
    }
  }

  return new Uint8Array(buffer);
}

function writeAscii(view, offset, str) {
  for (let i = 0; i < str.length; i += 1) {
    view.setUint8(offset + i, str.charCodeAt(i) & 0xff);
  }
}

// Vorberechnete CRC-32-Tabelle (IEEE 802.3)
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c >>> 0;
  }
  return table;
})();

export function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

/**
 * Erzeugt ein unkomprimiertes ZIP-Archiv (STORE, Methode 0) ohne externe Abhängigkeiten.
 * files: Array<{ name: string, data: Uint8Array }>
 */
export function createZipStore(files) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const file of files) {
    const nameBytes = encoder.encode(file.name);
    const data = file.data instanceof Uint8Array ? file.data : new Uint8Array(file.data);
    const crc = crc32(data);

    // Local File Header (30 Bytes + Filename)
    const localHeader = new ArrayBuffer(30 + nameBytes.length);
    const lv = new DataView(localHeader);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);       // Version needed
    lv.setUint16(6, 0x0800, true);   // UTF-8 Flag
    lv.setUint16(8, 0, true);        // Method 0 = STORE
    lv.setUint16(10, 0, true);       // Mod time
    lv.setUint16(12, 0x5421, true);  // Mod date
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);       // Extra length
    new Uint8Array(localHeader, 30).set(nameBytes);

    localParts.push(new Uint8Array(localHeader), data);

    // Central Directory Header (46 Bytes + Filename)
    const centralHeader = new ArrayBuffer(46 + nameBytes.length);
    const cv = new DataView(centralHeader);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);       // Version made by
    cv.setUint16(6, 20, true);       // Version needed
    cv.setUint16(8, 0x0800, true);   // UTF-8 Flag
    cv.setUint16(10, 0, true);       // Method 0 = STORE
    cv.setUint16(12, 0, true);       // Mod time
    cv.setUint16(14, 0x5421, true);  // Mod date
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);       // Extra length
    cv.setUint16(32, 0, true);       // Comment length
    cv.setUint16(34, 0, true);       // Disk start
    cv.setUint16(36, 0, true);       // Internal attrs
    cv.setUint32(38, 0, true);       // External attrs
    cv.setUint32(42, offset, true);  // Local header offset
    new Uint8Array(centralHeader, 46).set(nameBytes);

    centralParts.push(new Uint8Array(centralHeader));
    offset += 30 + nameBytes.length + data.length;
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);

  // End of Central Directory (22 Bytes)
  const eocd = new ArrayBuffer(22);
  const ev = new DataView(eocd);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalBytes = offset + centralSize + 22;
  const zip = new Uint8Array(totalBytes);
  let pos = 0;
  for (const part of localParts) {
    zip.set(part, pos);
    pos += part.length;
  }
  for (const part of centralParts) {
    zip.set(part, pos);
    pos += part.length;
  }
  zip.set(new Uint8Array(eocd), pos);

  return zip;
}

/**
 * Bereinigt einen Dateinamen für den Export (entfernt Sonderzeichen/Endungen).
 */
export function sanitizeFilename(name, fallback = 'sample') {
  const base = String(name || '')
    .replace(/\.[^/.]+$/, '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48);
  return base || fallback;
}
