import { initI18n, t, onLanguageChange } from './i18n.js';
import { initPwa } from './pwa.js';
import { initMidiBridge } from './midi-bridge-ui.js';
import { initSampleSlicer } from './sample-slicer-ui.js';
import { initGuideUi } from './guide-ui.js';

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initPwa();
  initMidiBridge();
  const slicer = initSampleSlicer();
  initGuideUi();

  const tabBridgeBtn = document.getElementById('tab-btn-bridge');
  const tabSlicerBtn = document.getElementById('tab-btn-slicer');
  const tabGuideBtn = document.getElementById('tab-btn-guide');
  const panelBridge = document.getElementById('panel-bridge');
  const panelSlicer = document.getElementById('panel-slicer');
  const panelGuide = document.getElementById('panel-guide');
  const headerSubtitle = document.getElementById('header-subtitle');

  let activeTab = 'bridge';

  function updateHeaderSubtitle() {
    if (activeTab === 'slicer') {
      headerSubtitle.textContent = t('header.subtitleSlicer');
    } else if (activeTab === 'guide') {
      headerSubtitle.textContent = t('header.subtitleGuide');
    } else {
      headerSubtitle.textContent = t('header.subtitleBridge');
    }
  }

  function switchTab(target) {
    activeTab = target === 'slicer' || target === 'guide' ? target : 'bridge';
    const isBridge = activeTab === 'bridge';
    const isSlicer = activeTab === 'slicer';
    const isGuide = activeTab === 'guide';

    panelBridge.classList.toggle('is-hidden', !isBridge);
    panelSlicer.classList.toggle('is-hidden', !isSlicer);
    panelGuide.classList.toggle('is-hidden', !isGuide);

    tabBridgeBtn.setAttribute('aria-selected', isBridge ? 'true' : 'false');
    tabSlicerBtn.setAttribute('aria-selected', isSlicer ? 'true' : 'false');
    tabGuideBtn.setAttribute('aria-selected', isGuide ? 'true' : 'false');

    tabBridgeBtn.classList.toggle('is-active', isBridge);
    tabSlicerBtn.classList.toggle('is-active', isSlicer);
    tabGuideBtn.classList.toggle('is-active', isGuide);

    updateHeaderSubtitle();

    if (isSlicer) {
      requestAnimationFrame(() => slicer.redraw());
    }
  }

  tabBridgeBtn.addEventListener('click', () => switchTab('bridge'));
  tabSlicerBtn.addEventListener('click', () => switchTab('slicer'));
  tabGuideBtn.addEventListener('click', () => switchTab('guide'));

  onLanguageChange(() => {
    updateHeaderSubtitle();
  });

  updateHeaderSubtitle();
});
