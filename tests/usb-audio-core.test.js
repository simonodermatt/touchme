import test from 'node:test';
import assert from 'node:assert/strict';
import {
  prepareSliceChannelsForLiveSend,
  generateCalibrationTone,
  findPreferredEp133Output,
  findNonEp133Output,
  isDefaultOutputEp133,
  getNextUnsentSliceIndex
} from '../src/usb-audio-core.js';

test('prepareSliceChannelsForLiveSend slices, downmixes to mono, fades, and normalizes to -0.3 dBFS', () => {
  const sr = 10000;
  const totalSamples = 10000; // 1.0s
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  for (let i = 0; i < totalSamples; i += 1) {
    // Stereo-Signal mit kleiner Amplitude (0.2 / 0.1 -> Mono 0.15)
    left[i] = 0.2 * Math.sin((2 * Math.PI * 200 * i) / sr);
    right[i] = 0.1 * Math.sin((2 * Math.PI * 200 * i) / sr);
  }

  const out = prepareSliceChannelsForLiveSend([left, right], sr, 0.2, 0.7, {
    mono: true,
    fadeInMs: 10,
    fadeOutMs: 15,
    normalize: true
  });

  assert.equal(out.length, 1, 'Expected mono downmix output (1 channel)');
  assert.equal(out[0].length, 5000, 'Expected 0.5s slice (5000 samples at 10kHz)');
  assert.equal(Math.abs(out[0][0]), 0, 'Fade-in must start at 0');
  assert.equal(Math.abs(out[0][out[0].length - 1]), 0, 'Fade-out must end at 0');

  let peak = 0;
  for (let i = 0; i < out[0].length; i += 1) {
    assert.ok(Number.isFinite(out[0][i]), 'Output sample must be finite');
    const abs = Math.abs(out[0][i]);
    if (abs > peak) peak = abs;
  }

  const expectedPeak = Math.pow(10, -0.3 / 20);
  assert.ok(
    Math.abs(peak - expectedPeak) < 1e-3,
    `Expected normalized peak ~${expectedPeak.toFixed(4)}, got ${peak.toFixed(4)}`
  );

  // Eingabedaten dürfen nicht mutiert werden
  assert.ok(Math.abs(left[2500]) <= 0.21);
});

test('prepareSliceChannelsForLiveSend preserves stereo when mono is false and handles edge cases', () => {
  const sr = 8000;
  const chL = new Float32Array(800).fill(0.4);
  const chR = new Float32Array(800).fill(-0.2);

  const stereo = prepareSliceChannelsForLiveSend([chL, chR], sr, 0.02, 0.06, {
    mono: false,
    fadeInMs: 0,
    fadeOutMs: 0,
    normalize: false
  });

  assert.equal(stereo.length, 2);
  assert.equal(stereo[0].length, 320);
  assert.ok(Math.abs(stereo[0][10] - 0.4) < 1e-6);
  assert.ok(Math.abs(stereo[1][10] - -0.2) < 1e-6);

  assert.deepEqual(prepareSliceChannelsForLiveSend([], sr, 0, 1), []);
  assert.deepEqual(prepareSliceChannelsForLiveSend([chL], 0, 0, 1), []);
});

test('generateCalibrationTone creates click-free -6 dBFS sine wave without clipping or NaN', () => {
  const sr = 48000;
  const tone = generateCalibrationTone(sr);

  assert.ok(tone instanceof Float32Array);
  assert.equal(tone.length, Math.round(sr * 0.75));
  assert.equal(tone[0], 0, 'Start sample must be 0 (click-free)');
  assert.equal(tone[tone.length - 1], 0, 'End sample must be 0 (click-free)');

  let peak = 0;
  for (let i = 0; i < tone.length; i += 1) {
    const v = tone[i];
    assert.ok(Number.isFinite(v), `Sample ${i} must be finite (no NaN/Infinity)`);
    assert.ok(Math.abs(v) <= 1.0, `Sample ${i} must not clip`);
    if (Math.abs(v) > peak) peak = Math.abs(v);
  }

  const maxAllowedPeak = Math.pow(10, -5.9 / 20); // <= -5.9 dBFS
  const minExpectedPeak = Math.pow(10, -6.2 / 20);
  assert.ok(
    peak <= maxAllowedPeak,
    `Peak ${peak.toFixed(5)} exceeds -5.9 dBFS (${maxAllowedPeak.toFixed(5)})`
  );
  assert.ok(
    peak >= minExpectedPeak,
    `Peak ${peak.toFixed(5)} is unexpectedly below -6.2 dBFS`
  );

  // Ungültige Samplerate liefert leeres Float32Array
  assert.equal(generateCalibrationTone(0).length, 0);
  assert.equal(generateCalibrationTone(-44100).length, 0);
});

test('findPreferredEp133Output detects EP-133 / K.O. II / Teenage Engineering audiooutput devices only', () => {
  const devices = [
    { deviceId: 'in-1', kind: 'audioinput', label: 'EP-133 K.O. II Microphone' },
    { deviceId: 'out-default', kind: 'audiooutput', label: 'Built-in Speakers' },
    { deviceId: '', kind: 'audiooutput', label: 'EP-133 Empty ID' },
    { deviceId: 'out-ep', kind: 'audiooutput', label: 'Teenage Engineering EP-133 K.O. II' },
    { deviceId: 'out-usb', kind: 'audiooutput', label: 'USB DAC' }
  ];

  const found = findPreferredEp133Output(devices);
  assert.ok(found);
  assert.equal(found.deviceId, 'out-ep');

  // Konkrete Hardware-ID hat Vorrang vor virtuellem Chromium-"default"/"communications"-Eintrag
  const withVirtualDefault = [
    { deviceId: 'default', kind: 'audiooutput', label: 'Default - Teenage Engineering EP-133 K.O. II' },
    { deviceId: 'communications', kind: 'audiooutput', label: 'Communications - EP-133' },
    { deviceId: 'hw-ep133', kind: 'audiooutput', label: 'Teenage Engineering EP-133 K.O. II' }
  ];
  assert.equal(findPreferredEp133Output(withVirtualDefault)?.deviceId, 'hw-ep133');

  // Fallback auf virtuelles "default", falls kein konkreter Hardware-Eintrag vorhanden ist
  const onlyVirtualDefault = [
    { deviceId: 'default', kind: 'audiooutput', label: 'Default - EP-133 USB Audio' }
  ];
  assert.equal(findPreferredEp133Output(onlyVirtualDefault)?.deviceId, 'default');

  assert.equal(
    findPreferredEp133Output([{ deviceId: 'ko2', kind: 'audiooutput', label: 'K.O. II USB Audio' }])?.deviceId,
    'ko2'
  );
  assert.equal(
    findPreferredEp133Output([{ deviceId: 'te', kind: 'audiooutput', label: 'teenage engineering usb' }])?.deviceId,
    'te'
  );
  assert.equal(
    findPreferredEp133Output([{ deviceId: 'sp', kind: 'audiooutput', label: 'MacBook Speakers' }]),
    null
  );
  assert.equal(findPreferredEp133Output(null), null);
});

test('prepareSliceChannelsForLiveSend handles silence, clipping, and inverted ranges safely', () => {
  const sr = 8000;
  const silence = new Float32Array(800);
  const resSilence = prepareSliceChannelsForLiveSend([silence], sr, 0, 0.1, {
    mono: true,
    fadeInMs: 5,
    fadeOutMs: 5,
    normalize: true
  });
  assert.equal(resSilence.length, 1);
  assert.equal(resSilence[0].length, 800);
  assert.ok(resSilence[0].every((v) => v === 0), 'Silence normalized must remain silent without NaN');

  const clipped = new Float32Array(800).fill(2.5);
  const resClipped = prepareSliceChannelsForLiveSend([clipped], sr, 0, 0.1, {
    normalize: true
  });
  const expectedPeak = Math.pow(10, -0.3 / 20);
  assert.ok(Math.abs(resClipped[0][100] - expectedPeak) < 1e-3, 'Clipped signal must normalize cleanly below 0 dBFS');

  const inverted = prepareSliceChannelsForLiveSend([clipped], sr, 0.08, 0.02);
  assert.equal(inverted[0].length, 0, 'Inverted range should produce 0 frames');
});

test('getNextUnsentSliceIndex advances, wraps around skipped slices, and returns -1 when complete', () => {
  // Normaler Ablauf: Slice 0 gesendet -> nächster ist 1
  assert.equal(getNextUnsentSliceIndex(4, 0, new Set([0])), 1);

  // Übersprungener Slice 1 wird nach Slice 3 im Kreis gefunden
  assert.equal(getNextUnsentSliceIndex(4, 3, new Set([0, 2, 3])), 1);

  // Mitte im Kit: 0 und 2 gesendet, aktuell bei 2 -> nächster ist 3
  assert.equal(getNextUnsentSliceIndex(4, 2, new Set([0, 2])), 3);

  // Alle gesendet -> -1
  assert.equal(getNextUnsentSliceIndex(4, 3, new Set([0, 1, 2, 3])), -1);

  // Start ohne aktuellen Index (-1)
  assert.equal(getNextUnsentSliceIndex(4, -1, new Set([0])), 1);

  // Array statt Set funktioniert ebenfalls
  assert.equal(getNextUnsentSliceIndex(3, 0, [0, 1]), 2);

  // Leere / ungültige Slice-Anzahl
  assert.equal(getNextUnsentSliceIndex(0, 0, new Set()), -1);
  assert.equal(getNextUnsentSliceIndex(-2, 0, new Set()), -1);
});

test('findNonEp133Output finds concrete non-EP-133 speakers/headphones and ignores virtual or EP-133 outputs', () => {
  const devices = [
    { deviceId: 'in-1', kind: 'audioinput', label: 'Built-in Microphone' },
    { deviceId: 'default', kind: 'audiooutput', label: 'Default - Teenage Engineering EP-133 K.O. II', groupId: 'g-ep' },
    { deviceId: 'communications', kind: 'audiooutput', label: 'Communications - Built-in Speakers', groupId: 'g-sp' },
    { deviceId: '', kind: 'audiooutput', label: 'Empty ID Speakers' },
    { deviceId: 'hw-ep', kind: 'audiooutput', label: 'Teenage Engineering EP-133 K.O. II', groupId: 'g-ep' },
    { deviceId: 'hw-ep-alt', kind: 'audiooutput', label: 'USB Audio Device', groupId: 'g-ep' },
    { deviceId: 'hw-sp', kind: 'audiooutput', label: 'MacBook Pro Speakers', groupId: 'g-sp' },
    { deviceId: 'hw-hp', kind: 'audiooutput', label: 'Studio Headphones', groupId: 'g-hp' }
  ];

  const alt = findNonEp133Output(devices);
  assert.ok(alt);
  assert.equal(alt.deviceId, 'hw-sp');

  // Bevorzugt benannte konkrete Geräte gegenüber unbenannten
  const withUnlabeledFirst = [
    { deviceId: 'hw-ep', kind: 'audiooutput', label: 'EP-133' },
    { deviceId: 'hw-anon', kind: 'audiooutput', label: '' },
    { deviceId: 'hw-phones', kind: 'audiooutput', label: 'Headphones' }
  ];
  assert.equal(findNonEp133Output(withUnlabeledFirst)?.deviceId, 'hw-phones');

  // Fallback auf unbenanntes konkretes Nicht-EP-133-Gerät, wenn keine Labels vorhanden sind
  const onlyUnlabeled = [
    { deviceId: 'hw-ep', kind: 'audiooutput', label: 'K.O. II USB' },
    { deviceId: 'hw-anon', kind: 'audiooutput', label: '' }
  ];
  assert.equal(findNonEp133Output(onlyUnlabeled)?.deviceId, 'hw-anon');

  // Gibt null zurück, wenn nur EP-133 oder virtuelle Ausgänge vorhanden sind
  assert.equal(
    findNonEp133Output([
      { deviceId: 'default', kind: 'audiooutput', label: 'Default - Built-in Speakers' },
      { deviceId: 'communications', kind: 'audiooutput', label: 'Communications' },
      { deviceId: 'hw-ep', kind: 'audiooutput', label: 'EP-133 K.O. II' }
    ]),
    null
  );
  assert.equal(findNonEp133Output([]), null);
  assert.equal(findNonEp133Output(null), null);
});

test('isDefaultOutputEp133 detects EP-133 as system default via label or matching groupId', () => {
  // Erkennung über Default-Label
  assert.equal(
    isDefaultOutputEp133([
      { deviceId: 'default', kind: 'audiooutput', label: 'Default - Teenage Engineering EP-133 K.O. II' },
      { deviceId: 'hw-sp', kind: 'audiooutput', label: 'Speakers' }
    ]),
    true
  );

  // Erkennung über übereinstimmende groupId (falls Browser-Default-Label keinen Gerätenamen trägt)
  assert.equal(
    isDefaultOutputEp133([
      { deviceId: 'default', kind: 'audiooutput', label: 'Default', groupId: 'g-ep133' },
      { deviceId: 'hw-ep', kind: 'audiooutput', label: 'EP-133 USB Audio', groupId: 'g-ep133' },
      { deviceId: 'hw-sp', kind: 'audiooutput', label: 'Speakers', groupId: 'g-sp' }
    ]),
    true
  );

  // System-Standard ist normaler Lautsprecher (EP-133 ist nur zusätzlich verbunden)
  assert.equal(
    isDefaultOutputEp133([
      { deviceId: 'default', kind: 'audiooutput', label: 'Default - MacBook Speakers', groupId: 'g-sp' },
      { deviceId: 'hw-sp', kind: 'audiooutput', label: 'MacBook Speakers', groupId: 'g-sp' },
      { deviceId: 'hw-ep', kind: 'audiooutput', label: 'EP-133 K.O. II', groupId: 'g-ep133' }
    ]),
    false
  );

  assert.equal(isDefaultOutputEp133([]), false);
  assert.equal(isDefaultOutputEp133(null), false);
});
