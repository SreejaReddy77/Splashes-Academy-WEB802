async function splashesApi(url, options = {}) {
  const response = await fetch(url, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const result = await response.json();
  if (!response.ok) throw new Error((result.errors || ['Request failed.']).join(' '));
  return result;
}
window.splashesApi = splashesApi;

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const { user } = await splashesApi('/api/me');
    if (user) {
      document.querySelector('#loginNav')?.setAttribute('hidden', '');
      document.querySelector('#accountNav')?.removeAttribute('hidden');
    }
  } catch (error) {
    // The public pages can still display when the API is temporarily unavailable.
  }
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
});
