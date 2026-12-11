// Hardware-UI Renderer für den EP-133 K.O. II + TouchMe Guide (Tab 03)
// Rendert vollständig über sichere DOM-APIs (kein innerHTML) und reagiert live auf Sprachwechsel.

import { getActiveLanguage, onLanguageChange } from './i18n.js';
import { getGuideContent } from './guide-content.js';

const INLINE_TOKEN_PATTERN =
  '\\[([^\\]]+)\\]\\((https:\\/\\/[^\\s)]+)\\)|`([^`]+)`|\\*\\*([^*]+)\\*\\*|\\*([^*]+)\\*';

function appendRichText(parent, rawText) {
  const text = String(rawText ?? '');
  const regex = new RegExp(INLINE_TOKEN_PATTERN, 'g');
  let lastIndex = 0;

  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      const link = document.createElement('a');
      link.href = match[2];
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'guide-inline-link';
      link.textContent = match[1];
      parent.appendChild(link);
    } else if (match[3] !== undefined) {
      const kbd = document.createElement('kbd');
      kbd.className = 'hw-kbd';
      kbd.textContent = match[3];
      parent.appendChild(kbd);
    } else if (match[4] !== undefined) {
      const strong = document.createElement('strong');
      appendRichText(strong, match[4]);
      parent.appendChild(strong);
    } else if (match[5] !== undefined) {
      const em = document.createElement('em');
      appendRichText(em, match[5]);
      parent.appendChild(em);
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parent.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function renderList(tagName, items, isSublist = false) {
  const list = document.createElement(tagName);
  list.className = isSublist
    ? 'guide-sublist'
    : tagName === 'ol'
      ? 'guide-ol'
      : 'guide-ul';

  for (const item of items) {
    const li = document.createElement('li');
    if (typeof item === 'string') {
      appendRichText(li, item);
    } else if (item && typeof item === 'object') {
      appendRichText(li, item.text || '');
      if (Array.isArray(item.subitems) && item.subitems.length > 0) {
        li.appendChild(renderList('ul', item.subitems, true));
      }
    }
    list.appendChild(li);
  }

  return list;
}

function renderTable(block) {
  const wrap = document.createElement('div');
  wrap.className = 'guide-table-wrap';

  const table = document.createElement('table');
  const colCount = Array.isArray(block.headers) ? block.headers.length : 0;
  table.className = colCount <= 2 ? 'guide-table guide-table--compact' : 'guide-table guide-table--wide';

  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  for (const headerText of block.headers) {
    const th = document.createElement('th');
    th.scope = 'col';
    appendRichText(th, headerText);
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  for (const row of block.rows) {
    const tr = document.createElement('tr');
    for (let i = 0; i < row.length; i += 1) {
      const td = document.createElement('td');
      const headerLabel = block.headers[i] || '';
      td.setAttribute('data-label', headerLabel);
      if (i === 0) {
        td.className = 'guide-table__lead';
      }
      appendRichText(td, row[i]);
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);

  wrap.appendChild(table);
  return wrap;
}

function renderBlock(block) {
  if (!block || typeof block !== 'object') return null;

  switch (block.type) {
    case 'p': {
      const p = document.createElement('p');
      p.className = 'guide-p';
      appendRichText(p, block.text);
      return p;
    }
    case 'h3': {
      const h3 = document.createElement('h3');
      h3.className = 'guide-subtitle';
      appendRichText(h3, block.text);
      return h3;
    }
    case 'ol':
      return renderList('ol', block.items || []);
    case 'ul':
      return renderList('ul', block.items || []);
    case 'table':
      return renderTable(block);
    case 'callout': {
      const box = document.createElement('div');
      box.className = 'guide-callout';
      if (block.label) {
        const label = document.createElement('div');
        label.className = 'guide-callout__label';
        label.textContent = block.label;
        box.appendChild(label);
      }
      const body = document.createElement('p');
      body.className = 'guide-callout__text';
      appendRichText(body, block.text);
      box.appendChild(body);
      return box;
    }
    default:
      return null;
  }
}

function renderOverviewCard(guide) {
  const card = document.createElement('section');
  card.className = 'hw-card guide-intro';

  const title = document.createElement('h2');
  title.className = 'guide-intro__title';
  title.textContent = guide.title;
  card.appendChild(title);

  const note = document.createElement('p');
  note.className = 'guide-intro__note';
  appendRichText(note, guide.shortNote);
  card.appendChild(note);

  const box = document.createElement('div');
  box.className = 'guide-overview';

  const ovTitle = document.createElement('h3');
  ovTitle.className = 'guide-overview__title';
  ovTitle.textContent = guide.overview.title;
  box.appendChild(ovTitle);

  box.appendChild(renderList('ul', guide.overview.items || []));
  card.appendChild(box);

  return card;
}

export function initGuideUi() {
  const root = document.getElementById('guide-root');
  if (!root) return null;

  const btnExpandAll = document.getElementById('btn-guide-expand-all');
  const btnCollapseAll = document.getElementById('btn-guide-collapse-all');

  // Zustand der geöffneten Kapitel über Sprachwechsel hinweg bewahren (Schritt 1 initial offen)
  const openState = new Map([['step-1', true]]);

  function render(lang) {
    const guide = getGuideContent(lang || getActiveLanguage());
    const fragment = document.createDocumentFragment();

    fragment.appendChild(renderOverviewCard(guide));

    for (const section of guide.sections) {
      const details = document.createElement('details');
      details.className = 'hw-card card guide-card';
      details.dataset.sectionId = section.id;
      details.open = Boolean(openState.get(section.id));

      details.addEventListener('toggle', () => {
        openState.set(section.id, details.open);
      });

      const summary = document.createElement('summary');
      summary.className = 'guide-card__summary';

      const numBadge = document.createElement('span');
      numBadge.className = 'guide-step-num tabular';
      numBadge.textContent = section.number;

      const titleSpan = document.createElement('span');
      titleSpan.className = 'guide-step-title';
      titleSpan.textContent = section.title;

      summary.appendChild(numBadge);
      summary.appendChild(titleSpan);
      details.appendChild(summary);

      const body = document.createElement('div');
      body.className = 'guide-card__body';

      for (const block of section.blocks) {
        const el = renderBlock(block);
        if (el) body.appendChild(el);
      }

      details.appendChild(body);
      fragment.appendChild(details);
    }

    root.replaceChildren(fragment);
  }

  function setAllExpanded(expanded) {
    const cards = root.querySelectorAll('details.guide-card');
    for (const details of cards) {
      details.open = expanded;
      if (details.dataset.sectionId) {
        openState.set(details.dataset.sectionId, expanded);
      }
    }
  }

  if (btnExpandAll) {
    btnExpandAll.addEventListener('click', () => setAllExpanded(true));
  }

  if (btnCollapseAll) {
    btnCollapseAll.addEventListener('click', () => setAllExpanded(false));
  }

  onLanguageChange((newLang) => {
    render(newLang);
  });

  render(getActiveLanguage());

  return {
    render,
    expandAll: () => setAllExpanded(true),
    collapseAll: () => setAllExpanded(false)
  };
}
