import packageInfo from '../package.json';

const buildVersion = document.getElementById('build-version');
if (buildVersion) {
  buildVersion.textContent = 'v' + packageInfo.version;
}

document.getElementById('court-splash')?.remove();
if (import.meta.env.PROD && 'serviceWorker' in navigator && !('__TAURI_INTERNALS__' in window)) {
  navigator.serviceWorker.register('/sw.js').catch(error => console.warn('Offline play unavailable', error));
}
