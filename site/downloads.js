// Use a short public campaign label when sharing a link, e.g. ?src=cookieclicker.
function downloadSource() {
  const campaign = new URLSearchParams(location.search).get('src');
  if (/^[a-z][a-z0-9-]{0,23}$/.test(campaign || '')) return campaign;
  if (!document.referrer) return 'direct';

  const host = new URL(document.referrer).hostname;
  for (const domain of ['reddit.com', 'steamcommunity.com', 'github.com', 'youtube.com', 'google.com', 'bing.com']) {
    if (host === domain || host.endsWith('.' + domain)) return domain.split('.')[0];
  }
  return 'other';
}

const source = downloadSource();
const store = document.querySelector('[data-download="store"]');
store.search = '?cid=website_' + source;

function countDownload(event) {
  if (event.button > 1 || event.defaultPrevented) return;
  const button = event.currentTarget.dataset.download;
  navigator.sendBeacon('/events/download?button=' + button + '&source=' + source);
}

for (const link of document.querySelectorAll('[data-download]')) {
  link.addEventListener('click', countDownload);
  link.addEventListener('auxclick', countDownload);
}
