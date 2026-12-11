import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
  normalizeLanguageCode,
  detectDeviceLanguage,
  resolveLanguage,
  translate
} from '../src/i18n.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

test('SUPPORTED_LANGUAGES contains all 10 offline languages', () => {
  assert.deepEqual(SUPPORTED_LANGUAGES, ['de', 'en', 'fr', 'it', 'es', 'pt', 'nl', 'ja', 'ru', 'uk']);
});

test('detectDeviceLanguage normalizes regional codes and falls back to en', () => {
  assert.equal(detectDeviceLanguage(['de-CH']), 'de');
  assert.equal(detectDeviceLanguage(['fr-FR']), 'fr');
  assert.equal(detectDeviceLanguage(['en-US']), 'en');
  assert.equal(detectDeviceLanguage(['it-CH']), 'it');
  assert.equal(detectDeviceLanguage(['es-MX']), 'es');
  assert.equal(detectDeviceLanguage(['pt-BR']), 'pt');
  assert.equal(detectDeviceLanguage(['nl-NL']), 'nl');
  assert.equal(detectDeviceLanguage(['ja-JP']), 'ja');
  assert.equal(detectDeviceLanguage(['ru-RU']), 'ru');
  assert.equal(detectDeviceLanguage(['uk-UA']), 'uk');
  assert.equal(detectDeviceLanguage(['uk_UA']), 'uk');
  assert.equal(detectDeviceLanguage(['ua-UA']), 'uk');
  assert.equal(detectDeviceLanguage(['pt_BR']), 'pt');

  // Prioritized list skips unsupported entries
  assert.equal(detectDeviceLanguage(['zh-CN', 'ko-KR', 'de-AT', 'en-US']), 'de');
  assert.equal(detectDeviceLanguage(['zh-CN', 'uk-UA', 'en-US']), 'uk');
  assert.equal(detectDeviceLanguage(['zh-CN', 'ru-RU', 'en-US']), 'ru');

  // Unknown language falls back to English
  assert.equal(detectDeviceLanguage(['zh-CN', 'ar-SA']), 'en');
  assert.equal(detectDeviceLanguage([]), 'en');
  assert.equal(detectDeviceLanguage('sv-SE'), 'en');
});

test('resolveLanguage respects explicit preference and auto mode', () => {
  assert.equal(resolveLanguage('auto', ['fr-CH']), 'fr');
  assert.equal(resolveLanguage('auto', ['xx-YY']), 'en');
  assert.equal(resolveLanguage('ja', ['de-DE']), 'ja');
  assert.equal(resolveLanguage('es-ES', ['de-DE']), 'es');
  assert.equal(resolveLanguage('invalid', ['it-IT']), 'it');
  assert.equal(normalizeLanguageCode('DE-ch'), 'de');
  assert.equal(normalizeLanguageCode('ko-KR'), null);
});

test('translate interpolates {var} placeholders and falls back cleanly', () => {
  assert.equal(
    translate('de', 'bridge.channelNum', { num: 7 }),
    'Kanal 7'
  );
  assert.equal(
    translate('en', 'bridge.statusConnected', { input: 'TouchMe', output: 'EP-133' }),
    'Connected: TouchMe → EP-133'
  );
  assert.equal(
    translate('ja', 'slicer.slicesCount', { count: 8 }),
    '8 スライス'
  );
  assert.equal(
    translate('ru', 'bridge.channelNum', { num: 3 }),
    'Канал 3'
  );
  assert.equal(
    translate('uk', 'slicer.slicesCount', { count: 4 }),
    '4 слайсів'
  );
  assert.equal(
    translate('fr', 'lang.autoOption', { lang: 'FR' }),
    'Auto (FR)'
  );
  // Unknown language falls back to en
  assert.equal(
    translate('xx', 'bridge.btnStart'),
    'Start MIDI'
  );
  // Missing placeholder remains untouched
  assert.equal(
    translate('en', 'bridge.channelNum', {}),
    'Channel {num}'
  );
  // Unknown key returns key itself
  assert.equal(
    translate('de', 'nonexistent.key'),
    'nonexistent.key'
  );
});

test('all 10 languages have identical, complete, non-empty translation keys and placeholders', () => {
  const baseKeys = Object.keys(TRANSLATIONS.en).sort();
  assert.ok(baseKeys.length > 80, `Expected comprehensive dictionary, got ${baseKeys.length} keys`);

  const extractPlaceholders = (str) =>
    Array.from(str.matchAll(/\{(\w+)\}/g), (m) => m[1]).sort();

  for (const lang of SUPPORTED_LANGUAGES) {
    assert.ok(TRANSLATIONS[lang], `Missing language dictionary: ${lang}`);
    const langKeys = Object.keys(TRANSLATIONS[lang]).sort();
    assert.deepEqual(
      langKeys,
      baseKeys,
      `Key mismatch between 'en' and '${lang}'`
    );

    for (const key of baseKeys) {
      const value = TRANSLATIONS[lang][key];
      assert.equal(typeof value, 'string', `${lang}.${key} must be a string`);
      assert.ok(value.trim().length > 0, `${lang}.${key} must not be empty`);
      assert.deepEqual(
        extractPlaceholders(value),
        extractPlaceholders(TRANSLATIONS.en[key]),
        `Placeholder mismatch for ${lang}.${key}`
      );
    }
  }
});

test('all data-i18n attributes in index.html exist in TRANSLATIONS', () => {
  const html = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
  const attrRegex = /data-i18n(?:-(?:aria|title|placeholder))?="([^"]+)"/g;
  const keys = Array.from(html.matchAll(attrRegex), (m) => m[1]);
  assert.ok(keys.length > 30, 'Expected data-i18n attributes in index.html');

  for (const key of keys) {
    assert.ok(
      Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, key),
      `index.html references missing i18n key: ${key}`
    );
  }
});

test('all i18n keys referenced in src/*.js exist in all 10 languages', () => {
  const srcDir = path.join(repoRoot, 'src');
  const jsFiles = fs.readdirSync(srcDir).filter((f) => f.endsWith('.js') && f !== 'i18n.js');
  const referencedKeys = new Set();

  for (const file of jsFiles) {
    const content = fs.readFileSync(path.join(srcDir, file), 'utf8');
    for (const m of content.matchAll(/\bt\(\s*['"]([^'"]+)['"]/g)) {
      referencedKeys.add(m[1]);
    }
    for (const m of content.matchAll(/\bsetStatus\(\s*['"]([^'"]+)['"]/g)) {
      referencedKeys.add(m[1]);
    }
    for (const m of content.matchAll(/['"]((?:app|header|nav|lang|pwa|bridge|slicer|guide)\.[a-zA-Z0-9_]+)['"]/g)) {
      referencedKeys.add(m[1]);
    }
  }

  assert.ok(referencedKeys.size > 40, `Expected JS i18n keys, found ${referencedKeys.size}`);
  for (const key of referencedKeys) {
    for (const lang of SUPPORTED_LANGUAGES) {
      assert.ok(
        Object.prototype.hasOwnProperty.call(TRANSLATIONS[lang], key),
        `Missing i18n key '${key}' in language '${lang}'`
      );
    }
  }
});
