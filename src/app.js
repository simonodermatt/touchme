import { initI18n, t, onLanguageChange } from './i18n.js';
import { initPwa } from './pwa.js';
import { initMidiBridge } from './midi-bridge-ui.js';
import { initSampleSlicer } from './sample-slicer-ui.js';

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initPwa();
  initMidiBridge();
  const slicer = initSampleSlicer();

  const tabBridgeBtn = document.getElementById('tab-btn-bridge');
  const tabSlicerBtn = document.getElementById('tab-btn-slicer');
  const panelBridge = document.getElementById('panel-bridge');
  const panelSlicer = document.getElementById('panel-slicer');
  const headerSubtitle = document.getElementById('header-subtitle');

  let activeTab = 'bridge';

  function updateHeaderSubtitle() {
    headerSubtitle.textContent =
      activeTab === 'bridge' ? t('header.subtitleBridge') : t('header.subtitleSlicer');
  }

  function switchTab(target) {
    activeTab = target === 'slicer' ? 'slicer' : 'bridge';
    const isBridge = activeTab === 'bridge';

    panelBridge.classList.toggle('is-hidden', !isBridge);
    panelSlicer.classList.toggle('is-hidden', isBridge);

    tabBridgeBtn.setAttribute('aria-selected', isBridge ? 'true' : 'false');
    tabSlicerBtn.setAttribute('aria-selected', !isBridge ? 'true' : 'false');

    tabBridgeBtn.classList.toggle('is-active', isBridge);
    tabSlicerBtn.classList.toggle('is-active', !isBridge);

    updateHeaderSubtitle();

    if (!isBridge) {
      requestAnimationFrame(() => slicer.redraw());
    }
  }

  tabBridgeBtn.addEventListener('click', () => switchTab('bridge'));
  tabSlicerBtn.addEventListener('click', () => switchTab('slicer'));

  onLanguageChange(() => {
    updateHeaderSubtitle();
  });

  updateHeaderSubtitle();
});
