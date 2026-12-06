const button = document.getElementById('install-button');
const dialog = document.getElementById('install-dialog');
const standalone = matchMedia('(display-mode: standalone)');
let installPrompt;

function updateInstallButton() {
  button.hidden = standalone.matches || navigator.standalone === true;
}

updateInstallButton();
standalone.addEventListener('change', updateInstallButton);

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
});

window.addEventListener('appinstalled', () => {
  installPrompt = undefined;
  button.hidden = true;
});

button.addEventListener('click', async () => {
  if (installPrompt) {
    const prompt = installPrompt;
    installPrompt = undefined;
    try {
      await prompt.prompt();
      return;
    } catch {
      // Use the manual instructions if the browser cannot show its prompt.
    }
  }
  dialog.showModal();
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register(new URL('./sw.js', import.meta.url), { type: 'module' })
    .catch(error => console.warn('Silver Grove offline setup:', error.message));
}
