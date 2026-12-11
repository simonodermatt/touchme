import test from 'node:test';
import assert from 'node:assert/strict';
import { SUPPORTED_LANGUAGES } from '../src/i18n.js';
import { GUIDE_CONTENT, getGuideContent } from '../src/guide-content.js';

function collectAllStrings(guide) {
  const out = [guide.title, guide.shortNote, guide.overview.title, ...guide.overview.items];
  for (const section of guide.sections) {
    out.push(section.id, section.number, section.title);
    for (const block of section.blocks) {
      if (block.type === 'p' || block.type === 'h3') {
        out.push(block.text);
      } else if (block.type === 'callout') {
        out.push(block.label, block.text);
      } else if (block.type === 'ol' || block.type === 'ul') {
        for (const item of block.items) {
          if (typeof item === 'string') {
            out.push(item);
          } else {
            out.push(item.text);
            for (const sub of item.subitems || []) {
              out.push(sub);
            }
          }
        }
      } else if (block.type === 'table') {
        out.push(...block.headers);
        for (const row of block.rows) {
          out.push(...row);
        }
      }
    }
  }
  return out;
}

function extractStructure(guide) {
  return {
    overviewItemCount: guide.overview.items.length,
    sections: guide.sections.map((sec) => ({
      id: sec.id,
      number: sec.number,
      blocks: sec.blocks.map((block) => {
        if (block.type === 'table') {
          return {
            type: 'table',
            cols: block.headers.length,
            rows: block.rows.map((r) => r.length)
          };
        }
        if (block.type === 'ol' || block.type === 'ul') {
          return {
            type: block.type,
            items: block.items.map((item) =>
              typeof item === 'string' ? 0 : (item.subitems || []).length
            )
          };
        }
        return { type: block.type };
      })
    }))
  };
}

test('GUIDE_CONTENT provides all 10 supported languages with identical 7-section structure', () => {
  assert.deepEqual(Object.keys(GUIDE_CONTENT), SUPPORTED_LANGUAGES);

  const baseStructure = extractStructure(GUIDE_CONTENT.de);
  assert.equal(baseStructure.overviewItemCount, 4);
  assert.equal(baseStructure.sections.length, 7);
  assert.deepEqual(
    baseStructure.sections.map((s) => s.id),
    ['step-1', 'step-2', 'step-3', 'step-4', 'step-5', 'step-6', 'step-7']
  );

  // Check exact table row counts: Step 2 (4 water samples), Step 5 (4 MIDI ranges), Step 7 (11 cheat-sheet shortcuts)
  const step2Table = GUIDE_CONTENT.de.sections[1].blocks.find((b) => b.type === 'table');
  const step5Table = GUIDE_CONTENT.de.sections[4].blocks.find((b) => b.type === 'table');
  const step7Table = GUIDE_CONTENT.de.sections[6].blocks.find((b) => b.type === 'table');
  assert.equal(step2Table.rows.length, 4);
  assert.equal(step5Table.rows.length, 4);
  assert.equal(step7Table.rows.length, 11);

  for (const lang of SUPPORTED_LANGUAGES) {
    const guide = GUIDE_CONTENT[lang];
    assert.ok(guide, `Missing guide content for language: ${lang}`);
    assert.deepEqual(
      extractStructure(guide),
      baseStructure,
      `Structure mismatch between 'de' and '${lang}'`
    );

    const strings = collectAllStrings(guide);
    for (const str of strings) {
      assert.equal(typeof str, 'string', `Non-string entry in '${lang}'`);
      assert.ok(str.trim().length > 0, `Empty string entry in '${lang}'`);
    }
  }
});

test('all 10 guide languages preserve authentic EP-133 hardware key labels', () => {
  const requiredHardwareTokens = [
    'MAIN',
    'SHIFT',
    'KEYS',
    'SOUND',
    'SAMPLE',
    'FX',
    'FADER',
    'ERASE',
    'ENTER',
    'KNOB X',
    'KNOB Y',
    'ONE',
    'KEY',
    'LEG',
    'ENV',
    'TIM',
    'REV',
    'LPF',
    '510',
    '511',
    '110',
    '111'
  ];

  for (const lang of SUPPORTED_LANGUAGES) {
    const combined = collectAllStrings(GUIDE_CONTENT[lang]).join('\n');
    for (const token of requiredHardwareTokens) {
      assert.ok(
        combined.includes(token),
        `Language '${lang}' is missing hardware token '${token}'`
      );
    }
  }
});

test('Russian (ru) and Ukrainian (uk) guides contain genuine Cyrillic translations', () => {
  const cyrillicRegex = /[\u0400-\u04FF]{3,}/;
  const ukrainianSpecificRegex = /[іїєґІЇЄҐ]/;

  for (const lang of ['ru', 'uk']) {
    const guide = GUIDE_CONTENT[lang];
    assert.match(guide.title, cyrillicRegex, `${lang} title must be Cyrillic`);
    assert.match(guide.overview.title, cyrillicRegex, `${lang} overview title must be Cyrillic`);

    for (const section of guide.sections) {
      assert.match(section.title, cyrillicRegex, `${lang} ${section.id} title must be Cyrillic`);
    }

    const cheatSheet = guide.sections[6].blocks.find((b) => b.type === 'table');
    for (const row of cheatSheet.rows) {
      assert.match(row[0], cyrillicRegex, `${lang} cheat-sheet action must be Cyrillic`);
    }
  }

  const ukCombined = collectAllStrings(GUIDE_CONTENT.uk).join(' ');
  assert.match(ukCombined, ukrainianSpecificRegex, 'uk guide should use Ukrainian Cyrillic characters');
  assert.notEqual(GUIDE_CONTENT.ru.title, GUIDE_CONTENT.uk.title);
});

test('getGuideContent resolves regional codes and falls back to English for unknown languages', () => {
  assert.equal(getGuideContent('de-CH'), GUIDE_CONTENT.de);
  assert.equal(getGuideContent('ru-RU'), GUIDE_CONTENT.ru);
  assert.equal(getGuideContent('uk-UA'), GUIDE_CONTENT.uk);
  assert.equal(getGuideContent('ua'), GUIDE_CONTENT.uk);
  assert.equal(getGuideContent('ja-JP'), GUIDE_CONTENT.ja);

  assert.equal(getGuideContent('unknown'), GUIDE_CONTENT.en);
  assert.equal(getGuideContent('zh-CN'), GUIDE_CONTENT.en);
  assert.equal(getGuideContent(''), GUIDE_CONTENT.en);
  assert.equal(getGuideContent(null), GUIDE_CONTENT.en);
});
