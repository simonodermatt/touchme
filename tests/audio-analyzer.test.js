import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeAudio } from '../src/audio-analyzer.js';

function makeSineBurst(sampleRate, totalSec, bursts) {
  const len = Math.round(sampleRate * totalSec);
  const out = new Float32Array(len);
  for (const { startSec, durSec, freq = 220, amp = 0.8 } of bursts) {
    const sIdx = Math.round(startSec * sampleRate);
    const eIdx = Math.min(len, Math.round((startSec + durSec) * sampleRate));
    for (let i = sIdx; i < eIdx; i += 1) {
      const t = (i - sIdx) / sampleRate;
      const env = Math.exp(-t * 10);
      out[i] += Math.sin(2 * Math.PI * freq * t) * amp * env;
    }
  }
  return out;
}

test('analyzeAudio oneshot mode detects distinct drum hits', () => {
  const sr = 44100;
  const audio = makeSineBurst(sr, 2.5, [
    { startSec: 0.2, durSec: 0.25, freq: 110, amp: 0.9 },
    { startSec: 0.9, durSec: 0.25, freq: 330, amp: 0.85 },
    { startSec: 1.7, durSec: 0.3, freq: 520, amp: 0.8 }
  ]);

  const slices = analyzeAudio(audio, sr, { mode: 'oneshot', maxSlices: 6, sensitivity: 0.7 });
  assert.equal(slices.length, 3);
  assert.ok(Math.abs(slices[0].startTime - 0.2) < 0.03);
  assert.ok(Math.abs(slices[1].startTime - 0.9) < 0.03);
  assert.ok(Math.abs(slices[2].startTime - 1.7) < 0.03);
});

test('analyzeAudio phrase mode detects contiguous active phrases', () => {
  const sr = 44100;
  const len = sr * 6;
  const audio = new Float32Array(len);
  // Phrase 1: 0.5s .. 2.5s
  for (let i = Math.round(0.5 * sr); i < Math.round(2.5 * sr); i += 1) {
    audio[i] = Math.sin((2 * Math.PI * 220 * i) / sr) * 0.7;
  }
  // Phrase 2: 3.5s .. 5.5s
  for (let i = Math.round(3.5 * sr); i < Math.round(5.5 * sr); i += 1) {
    audio[i] = Math.sin((2 * Math.PI * 330 * i) / sr) * 0.6;
  }

  const slices = analyzeAudio(audio, sr, { mode: 'phrase', maxSlices: 6, sensitivity: 0.6 });
  assert.equal(slices.length, 2);
  assert.ok(slices[0].duration >= 1.5 && slices[0].duration <= 2.3);
  assert.ok(slices[1].duration >= 1.5 && slices[1].duration <= 2.3);
});

test('analyzeAudio returns empty array for silence', () => {
  const silent = new Float32Array(44100);
  assert.deepEqual(analyzeAudio(silent, 44100, { mode: 'oneshot' }), []);
  assert.deepEqual(analyzeAudio(silent, 44100, { mode: 'phrase' }), []);
});

test('analyzeAudio handles empty and very short (<50ms) audio safely', () => {
  const empty = new Float32Array(0);
  assert.deepEqual(analyzeAudio(empty, 44100, { mode: 'oneshot' }), []);
  assert.deepEqual(analyzeAudio(empty, 44100, { mode: 'phrase' }), []);

  // 20 ms sine burst
  const short20ms = makeSineBurst(44100, 0.02, [{ startSec: 0, durSec: 0.02, freq: 440, amp: 0.8 }]);
  const oneShot20 = analyzeAudio(short20ms, 44100, { mode: 'oneshot' });
  assert.ok(Array.isArray(oneShot20));
  assert.equal(oneShot20.length, 1);
  assert.ok(oneShot20[0].endSample > oneShot20[0].startSample);

  const phrase20 = analyzeAudio(short20ms, 44100, { mode: 'phrase' });
  assert.deepEqual(phrase20, []);
});

test('analyzeAudio handles clipped (>1.0 / <-1.0) signals without NaN', () => {
  const sr = 44100;
  const clipped = makeSineBurst(sr, 1.5, [
    { startSec: 0.15, durSec: 0.2, freq: 220, amp: 2.5 },
    { startSec: 0.8, durSec: 0.2, freq: 440, amp: 3.0 }
  ]);
  const slices = analyzeAudio(clipped, sr, { mode: 'oneshot', maxSlices: 4, sensitivity: 0.6 });
  assert.equal(slices.length, 2);
  for (const s of slices) {
    assert.ok(Number.isFinite(s.score));
    assert.ok(Number.isFinite(s.peak));
    assert.ok(s.endSample > s.startSample);
  }
});
