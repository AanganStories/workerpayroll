(() => {
  const installButton = document.getElementById('installAppButton');
  let deferredInstallPrompt = null;

  if (installButton && !window.isSecureContext) {
    installButton.hidden = false;
    installButton.disabled = true;
    installButton.textContent = 'HTTPS REQUIRED';
  }

  if (installButton) {
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      deferredInstallPrompt = event;
      installButton.hidden = false;
    });

    installButton.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;

      const prompt = deferredInstallPrompt;
      deferredInstallPrompt = null;
      installButton.disabled = true;
      try {
        await prompt.prompt();
        await prompt.userChoice;
        installButton.hidden = true;
      } finally {
        installButton.disabled = false;
      }
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      installButton.hidden = true;
    });
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .catch(error => console.error('SeleryWorker offline support could not be enabled.', error));
    }, { once: true });
  }
})();
