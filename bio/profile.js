(() => {
  'use strict';
  const root = document.documentElement;
  const byId = (name) => document.getElementById(name);
  const lang = byId('lang');
  const share = byId('share');
  const url = document.querySelector('link[rel="canonical"]').href;
  const query = new URLSearchParams(location.search);
  const preferred = query.get('lang') || navigator.language || 'en';
  function setLanguage(turkish) {
    const locale = turkish ? 'tr' : 'en';
    root.lang = locale;
    document.title = turkish ? 'Mustafa Umut Özbek · Dal, portföy, YouTube ve LinkedIn' : 'Mustafa Umut Özbek · Dal, portfolio, YouTube & LinkedIn';
    lang.querySelector('span').textContent = turkish ? 'EN' : 'TR';
    lang.lang = turkish ? 'en' : 'tr';
    lang.setAttribute('aria-label', turkish ? 'EN · English' : 'TR · Türkçe');
    share.setAttribute('aria-label', turkish ? 'Bu sayfayı paylaş' : 'Share this page');
    byId('web').href = 'https://dalkoy.pages.dev/?lang=' + locale;
    byId('about-dal').href = '../dal/' + (turkish ? 'tr/' : '') + (location.protocol === 'file:' ? 'index.html' : '');
    byId('status').textContent = '';
  }
  setLanguage(/^tr(-|$)/i.test(preferred));
  lang.hidden = false;
  share.hidden = false;
  lang.addEventListener('click', () => {
    setLanguage(root.lang !== 'tr');
    try { history.replaceState(null, '', '?lang=' + root.lang); } catch {}
  });
  let timer;
  share.addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Mustafa Umut Özbek', url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      const message = byId('status');
      message.textContent = root.lang === 'tr' ? 'Bağlantı kopyalandı' : 'Link copied';
      clearTimeout(timer);
      timer = setTimeout(() => { message.textContent = ''; }, 2250);
    } catch {
      byId('manual').hidden = false;
      byId('link').focus();
      byId('link').select();
    }
  });
})();
