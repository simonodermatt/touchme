import { t, onLanguageChange } from './i18n.js';

const VISIBILITY_REFRESH_COOLDOWN_MS = 30000;

export function initPwa() {
  const elNetBadge = document.getElementById('pwa-net-badge');
  const elNetLabel = document.getElementById('pwa-net-label');
  const elInstallBtn = document.getElementById('btn-pwa-install');
  const elUpdateBanner = document.getElementById('pwa-update-banner');
  const elUpdateMsg = document.getElementById('pwa-update-msg');
  const elReloadBtn = document.getElementById('btn-pwa-reload');
  const elDismissBtn = document.getElementById('btn-pwa-dismiss');

  let swRegistration = null;
  let deferredInstallPrompt = null;
  let hadControllerOnLoad = Boolean(navigator.serviceWorker && navigator.serviceWorker.controller);
  let lastRefreshMs = 0;

  function renderNetworkStatus() {
    if (!elNetBadge || !elNetLabel) return;
    const online = navigator.onLine !== false;
    elNetBadge.classList.toggle('is-offline', !online);
    elNetLabel.textContent = online ? t('pwa.online') : t('pwa.offline');
    elNetBadge.setAttribute('title', online ? t('pwa.onlineTitle') : t('pwa.offlineTitle'));
  }

  function showUpdateBanner() {
    if (!elUpdateBanner) return;
    if (elUpdateMsg) {
      elUpdateMsg.textContent = t('pwa.updateAvailable');
    }
    elUpdateBanner.classList.remove('is-hidden');
  }

  function hideUpdateBanner() {
    if (!elUpdateBanner) return;
    elUpdateBanner.classList.add('is-hidden');
  }

  function requestCacheRefresh(force = false) {
    if (!navigator.onLine) return;
    const now = Date.now();
    if (!force && now - lastRefreshMs < VISIBILITY_REFRESH_COOLDOWN_MS) return;
    lastRefreshMs = now;

    if (swRegistration) {
      swRegistration.update().catch(() => {});
      const worker =
        swRegistration.active ||
        swRegistration.waiting ||
        navigator.serviceWorker?.controller;
      if (worker) {
        try {
          worker.postMessage({ type: 'REFRESH_CACHE' });
        } catch {
          // Ignorieren falls Worker nicht erreichbar
        }
      }
    }
  }

  // Online / Offline Events
  window.addEventListener('online', () => {
    renderNetworkStatus();
    requestCacheRefresh(true);
  });

  window.addEventListener('offline', () => {
    renderNetworkStatus();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && navigator.onLine) {
      requestCacheRefresh(false);
    }
  });

  // Update-Banner Buttons
  if (elReloadBtn) {
    elReloadBtn.addEventListener('click', () => {
      window.location.reload();
    });
  }
  if (elDismissBtn) {
    elDismissBtn.addEventListener('click', hideUpdateBanner);
  }

  // Install-Prompt (beforeinstallprompt)
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (elInstallBtn) {
      elInstallBtn.classList.remove('is-hidden');
    }
  });

  if (elInstallBtn) {
    elInstallBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      elInstallBtn.disabled = true;
      try {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
      } catch {
        // Ignorieren
      } finally {
        deferredInstallPrompt = null;
        elInstallBtn.disabled = false;
        elInstallBtn.classList.add('is-hidden');
      }
    });
  }

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (elInstallBtn) {
      elInstallBtn.classList.add('is-hidden');
    }
  });

  // Service Worker Registrierung (HTTPS oder localhost)
  const isLocalhost = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
  const canUseSw =
    'serviceWorker' in navigator && (window.isSecureContext || isLocalhost);

  if (canUseSw) {
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'CACHE_REFRESHED' && event.data.updated) {
        showUpdateBanner();
      }
    });

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadControllerOnLoad) {
        showUpdateBanner();
      } else {
        hadControllerOnLoad = true;
      }
    });

    navigator.serviceWorker
      .register('./sw.js', { scope: './' })
      .then((reg) => {
        swRegistration = reg;
        if (navigator.onLine) {
          reg.update().catch(() => {});
        }
      })
      .catch(() => {
        // Registrierung fehlgeschlagen (z. B. inkognito oder eingeschränkter Kontext)
      });
  }

  onLanguageChange(() => {
    renderNetworkStatus();
    if (elUpdateMsg && elUpdateBanner && !elUpdateBanner.classList.contains('is-hidden')) {
      elUpdateMsg.textContent = t('pwa.updateAvailable');
    }
  });

  renderNetworkStatus();
}
