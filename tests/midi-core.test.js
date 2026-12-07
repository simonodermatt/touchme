import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeSettings,
  formatNoteName,
  clampMidiNote,
  resolveOutputChannel,
  findBestPort,
  processMidiMessage
} from '../src/midi-core.js';

test('sanitizeSettings clamps octave and validates channel', () => {
  const s = sanitizeSettings({
    octave: 9,
    targetChannel: '17',
    passPitchBend: false,
    passCC: true,
    inputName: 'TouchMe'
  });
  assert.equal(s.octave, 3);
  assert.equal(s.targetChannel, 'original');
  assert.equal(s.passPitchBend, false);
  assert.equal(s.passCC, true);
  assert.equal(s.inputName, 'TouchMe');
});

test('formatNoteName and clampMidiNote work as expected', () => {
  assert.equal(formatNoteName(60), 'C4 (60)');
  assert.equal(formatNoteName(48), 'C3 (48)');
  assert.equal(clampMidiNote(-10), 0);
  assert.equal(clampMidiNote(200), 127);
});

test('resolveOutputChannel handles original and explicit channels', () => {
  assert.equal(resolveOutputChannel(5, 'original'), 5);
  assert.equal(resolveOutputChannel(5, '1'), 0);
  assert.equal(resolveOutputChannel(5, '10'), 9);
});

test('findBestPort prefers savedName, falls back to regex', () => {
  const ports = [
    { id: '1', name: 'Generic USB MIDI', manufacturer: '' },
    { id: '2', name: 'Playtronica TouchMe', manufacturer: 'Playtronica' },
    { id: '3', name: 'EP-133 K.O. II', manufacturer: 'Teenage Engineering' }
  ];
  const m1 = findBestPort(ports, 'Generic USB MIDI', /touchme/i);
  assert.equal(m1.port.id, '1');
  assert.equal(m1.reason, 'gemerkt');

  const m2 = findBestPort(ports, 'Missing', /ep[\s-]*133/i);
  assert.equal(m2.port.id, '3');
  assert.equal(m2.reason, 'auto');
});

test('processMidiMessage tracks active notes across octave changes', () => {
  const activeNotes = new Map();
  const settings = { targetChannel: '2', octave: 1, passPitchBend: true, passCC: false };

  // Note On C3 (48) on ch 0 -> C4 (60) on ch 1
  const resOn = processMidiMessage([0x90, 48, 100], settings, activeNotes);
  assert.deepEqual(resOn.sends, [[0x91, 60, 100]]);
  assert.equal(activeNotes.size, 1);

  // Change octave while note held
  settings.octave = -2;
  const resOff = processMidiMessage([0x80, 48, 0], settings, activeNotes);
  assert.deepEqual(resOff.sends, [[0x81, 60, 0]]);
  assert.equal(activeNotes.size, 0);

  // CC filtered out
  const resCC = processMidiMessage([0xb0, 74, 64], settings, activeNotes);
  assert.equal(resCC.sends.length, 0);
});
