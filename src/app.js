import { initMidiBridge } from './midi-bridge-ui.js';
import { initSampleSlicer } from './sample-slicer-ui.js';

document.addEventListener('DOMContentLoaded', () => {
  initMidiBridge();
  const slicer = initSampleSlicer();

  const tabBridgeBtn = document.getElementById('tab-btn-bridge');
  const tabSlicerBtn = document.getElementById('tab-btn-slicer');
  const panelBridge = document.getElementById('panel-bridge');
  const panelSlicer = document.getElementById('panel-slicer');
  const headerSubtitle = document.getElementById('header-subtitle');

  function switchTab(target) {
    const isBridge = target === 'bridge';

    panelBridge.classList.toggle('hidden', !isBridge);
    panelSlicer.classList.toggle('hidden', isBridge);

    tabBridgeBtn.setAttribute('aria-selected', isBridge ? 'true' : 'false');
    tabSlicerBtn.setAttribute('aria-selected', !isBridge ? 'true' : 'false');

    tabBridgeBtn.classList.toggle('bg-ink', isBridge);
    tabBridgeBtn.classList.toggle('text-chassis', isBridge);
    tabBridgeBtn.classList.toggle('bg-well', !isBridge);
    tabBridgeBtn.classList.toggle('text-ink', !isBridge);

    tabSlicerBtn.classList.toggle('bg-ink', !isBridge);
    tabSlicerBtn.classList.toggle('text-chassis', !isBridge);
    tabSlicerBtn.classList.toggle('bg-well', isBridge);
    tabSlicerBtn.classList.toggle('text-ink', isBridge);

    headerSubtitle.textContent = isBridge
      ? 'USB-MIDI-ROUTER // 01'
      : 'SAMPLE-SLICER // 02';

    if (!isBridge) {
      requestAnimationFrame(() => slicer.redraw());
    }
  }

  tabBridgeBtn.addEventListener('click', () => switchTab('bridge'));
  tabSlicerBtn.addEventListener('click', () => switchTab('slicer'));
});
