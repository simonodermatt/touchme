import test from 'node:test';
import assert from 'node:assert/strict';
import {
  downmixToMono,
  applyFadesToChannels,
  normalizeChannels,
  findNearestZeroCrossing,
  encodeWav16BitPcm,
  crc32,
  createZipStore,
  sanitizeFilename
} from '../src/wav-zip.js';

test('downmixToMono averages stereo channels', () => {
  const ch0 = new Float32Array([1.0, -0.5, 0.25]);
  const ch1 = new Float32Array([0.0, 0.5, 0.75]);
  const mono = downmixToMono([ch0, ch1]);
  assert.equal(mono.length, 3);
  assert.ok(Math.abs(mono[0] - 0.5) < 1e-6);
  assert.ok(Math.abs(mono[1] - 0.0) < 1e-6);
  assert.ok(Math.abs(mono[2] - 0.5) < 1e-6);
});

test('normalizeChannels peaks at -0.3 dBFS', () => {
  const ch = new Float32Array([0.25, -0.5, 0.1]);
  const [norm] = normalizeChannels([ch], -0.3);
  const expectedPeak = Math.pow(10, -0.3 / 20);
  const actualPeak = Math.max(...Array.from(norm, Math.abs));
  assert.ok(Math.abs(actualPeak - expectedPeak) < 1e-5);
});

test('applyFadesToChannels zeroes start and end samples', () => {
  const ch = new Float32Array(1000).fill(1.0);
  const [faded] = applyFadesToChannels([ch], 1000, 100, 100);
  assert.equal(faded[0], 0);
  assert.equal(faded[999], 0);
  assert.ok(Math.abs(faded[500] - 1.0) < 1e-6);
});

test('findNearestZeroCrossing locates sign change', () => {
  const samples = new Float32Array([0.5, 0.4, 0.1, -0.05, -0.3, -0.6]);
  const idx = findNearestZeroCrossing(samples, 1, 10);
  assert.ok(idx === 2 || idx === 3);
});

test('encodeWav16BitPcm writes valid RIFF/WAVE header and PCM data', () => {
  const mono = new Float32Array([0, 0.5, -0.5, 1.0, -1.0]);
  const wav = encodeWav16BitPcm([mono], 46875);
  assert.equal(wav.length, 44 + 5 * 2);

  const view = new DataView(wav.buffer);
  assert.equal(String.fromCharCode(...wav.slice(0, 4)), 'RIFF');
  assert.equal(view.getUint32(4, true), 36 + 10);
  assert.equal(String.fromCharCode(...wav.slice(8, 12)), 'WAVE');
  assert.equal(String.fromCharCode(...wav.slice(12, 16)), 'fmt ');
  assert.equal(view.getUint16(20, true), 1); // PCM
  assert.equal(view.getUint16(22, true), 1); // Mono
  assert.equal(view.getUint32(24, true), 46875); // SampleRate
  assert.equal(view.getUint16(34, true), 16); // BitsPerSample
  assert.equal(String.fromCharCode(...wav.slice(36, 40)), 'data');
  assert.equal(view.getUint32(40, true), 10);
  assert.equal(view.getInt16(44, true), 0);
  assert.equal(view.getInt16(44 + 6, true), 32767);
  assert.equal(view.getInt16(44 + 8, true), -32768);
});

test('crc32 and createZipStore produce valid ZIP archive', () => {
  const hello = new TextEncoder().encode('hello');
  assert.equal(crc32(hello), 0x3610a686);

  const zip = createZipStore([
    { name: 'kick.wav', data: new Uint8Array([1, 2, 3, 4]) },
    { name: 'snare.wav', data: new Uint8Array([5, 6, 7]) }
  ]);
  const dv = new DataView(zip.buffer);
  // Local file header signature
  assert.equal(dv.getUint32(0, true), 0x04034b50);
  // EOCD signature at end - 22 bytes
  assert.equal(dv.getUint32(zip.length - 22, true), 0x06054b50);
  // Total entries = 2
  assert.equal(dv.getUint16(zip.length - 12, true), 2);
});

test('sanitizeFilename cleans extensions and special characters', () => {
  assert.equal(sanitizeFilename('Mein Beat #1 (Final).mp3'), 'Mein_Beat_1_Final');
  assert.equal(sanitizeFilename('...'), 'sample');
});

test('encodeWav16BitPcm handles stereo, clipping, empty frames, and invalid input', () => {
  assert.throws(() => encodeWav16BitPcm([], 44100));

  const zeroWav = encodeWav16BitPcm([new Float32Array(0)], 44100);
  assert.equal(zeroWav.length, 44);

  const l = new Float32Array([2.5, -3.0]);
  const r = new Float32Array([-0.5, 0.5]);
  const wav = encodeWav16BitPcm([l, r], 44100);
  assert.equal(wav.length, 44 + 2 * 4);

  const dv = new DataView(wav.buffer);
  assert.equal(dv.getUint16(22, true), 2); // Stereo
  assert.equal(dv.getUint32(28, true), 44100 * 4); // ByteRate
  assert.equal(dv.getUint16(32, true), 4); // BlockAlign
  assert.equal(dv.getInt16(44, true), 32767); // L0 clamped
  assert.equal(dv.getInt16(46, true), -16384); // R0
  assert.equal(dv.getInt16(48, true), -32768); // L1 clamped
  assert.equal(dv.getInt16(50, true), 16384); // R1
});

test('createZipStore handles empty file list', () => {
  const zip = createZipStore([]);
  assert.equal(zip.length, 22);
  const dv = new DataView(zip.buffer);
  assert.equal(dv.getUint32(0, true), 0x06054b50);
  assert.equal(dv.getUint16(10, true), 0);
});

test('applyFadesToChannels and normalizeChannels handle overlapping fades and silence', () => {
  const short = new Float32Array(10).fill(1.0);
  const [faded] = applyFadesToChannels([short], 1000, 20, 20);
  assert.equal(faded[0], 0);
  assert.equal(faded[9], 0);

  const silent = new Float32Array(16);
  const [normSilent] = normalizeChannels([silent], -0.3);
  assert.ok(Array.from(normSilent).every((v) => v === 0));
});
