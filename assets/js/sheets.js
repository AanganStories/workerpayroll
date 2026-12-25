(function () {
  const stateKey = 'seleryworker_payroll_state_v1';
  let saveTimer = null;
  let saveSequence = 0;
  let serverRevision = 0;
  let pendingSave = null;
  let saveTail = Promise.resolve();

  function getBackendUrl() {
    const url = String(window.SELERYWORKER_CONFIG?.backendUrl || '').trim();
    return url && /^https:\/\/script\.googleusercontent\.com\/|^https:\/\/script\.google\.com\/macros\/s\//i.test(url)
      ? url
      : '';
  }

  function getSessionToken() {
    try {
      const session = JSON.parse(window.sessionStorage.getItem('seleryworker_session_v1') || 'null');
      return session ? String(session.token || '') : '';
    } catch {
      return '';
    }
  }

  function updateNetworkUI(online) {
    document.body.classList.toggle('network-offline', !online);
    if (!online && !/offline\.html$/i.test(window.location.pathname)) {
      try {
        window.sessionStorage.setItem('seleryworker_return_url', window.location.href);
      } catch {}
      window.location.replace('offline.html');
    }
  }

  async function request(action, payload = {}) {
    const backendUrl = getBackendUrl();
    if (!backendUrl) throw new Error('Google Sheets backend is not configured.');
    if (!navigator.onLine) throw new Error('No internet connection.');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    let response;
    try {
      response = await fetch(backendUrl, {
        method: 'POST',
        mode: 'cors',
        cache: 'no-store',
        signal: controller.signal,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action,
          token: getSessionToken(),
          origin: window.location.origin,
          nonce: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
          payload
        })
      });
    } finally {
      window.clearTimeout(timeout);
    }

    if (!response.ok) throw new Error(`Server returned HTTP ${response.status}.`);
    const data = await response.json();
    if (!data || data.ok !== true) throw new Error(data?.error || 'The server rejected the request.');
    return data;
  }

  async function bootstrap() {
    const data = await request('bootstrap');
    if (!data.state || typeof data.state !== 'object') throw new Error('The server returned invalid payroll data.');
    serverRevision = Number(data.revision) || 0;
    return data.state;
  }

  function queueSave(state) {
    if (!getBackendUrl()) return Promise.resolve(false);
    if (saveTimer !== null) window.clearTimeout(saveTimer);
    if (pendingSave) pendingSave.resolve(false);

    return new Promise(resolve => {
      pendingSave = { state: JSON.parse(JSON.stringify(state)), resolve };
      saveTimer = window.setTimeout(async () => {
        saveTimer = null;
        const current = pendingSave;
        pendingSave = null;
        const sequence = ++saveSequence;
        const send = async () => {
          try {
            document.body.classList.add('is-syncing');
            const result = await request('savePayrollState', {
              state: current.state,
              expectedRevision: serverRevision
            });
            serverRevision = Number(result.revision);
            if (result.conflict) {
              window.dispatchEvent(new CustomEvent('seleryworker-sync-conflict'));
              current.resolve(false);
              return;
            }
            if (sequence === saveSequence) document.body.classList.remove('is-syncing');
            current.resolve(true);
          } catch (error) {
            if (sequence === saveSequence) {
              document.body.classList.remove('is-syncing');
              window.dispatchEvent(new CustomEvent('seleryworker-sync-error', { detail: error }));
            }
            current.resolve(false);
          }
        };
        saveTail = saveTail.then(send, send);
      }, 250);
    });
  }

  window.addEventListener('online', () => updateNetworkUI(true));
  window.addEventListener('offline', () => updateNetworkUI(false));
  updateNetworkUI(navigator.onLine);

  window.SelerySheets = Object.freeze({
    isConfigured: () => Boolean(getBackendUrl()),
    bootstrap,
    queueSave,
    request
  });
})();
