const english = new URLSearchParams(location.search).get('lang') === 'en';
const links = document.querySelectorAll('nav a, .brand');
if (english) {
  document.documentElement.lang = 'en';
  const title = document.querySelector('h1.wrap [lang="en"]');
  document.title = title ? title.textContent + ' | Hongyun Zheng' : 'Hongyun Zheng · 郑宏运 | Huazhong Agricultural University';
  for (const link of links) link.search = '?lang=en';
  const switcher = document.getElementById('language');
  switcher.href = location.pathname;
  switcher.hreflang = 'zh';
}

// Keep earlier links to homepage sections working.
if (document.getElementById('about')) {
  const legacy = { '#papers': 'papers.html', '#grants': 'grants.html', '#teaching': 'teaching.html' };
  const destination = legacy[location.hash];
  if (destination) location.replace(destination + location.search);
}
