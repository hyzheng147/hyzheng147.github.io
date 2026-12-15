const params = new URLSearchParams(location.search);
const english = params.get('lang') === 'en';
const switcher = document.getElementById('language');
const alternate = new URL(location.href);
if (english) {
  document.documentElement.lang = 'en';
  const title = document.querySelector('h1.wrap [lang="en"]');
  document.title = title ? title.textContent + ' | Hongyun Zheng' : 'Hongyun Zheng · 郑宏运 | Huazhong Agricultural University';
  for (const link of document.querySelectorAll('nav a, .brand')) link.search = '?lang=en';
  alternate.searchParams.delete('lang');
  switcher.hreflang = 'zh';
} else {
  alternate.searchParams.set('lang', 'en');
}
alternate.hash = '';
switcher.href = alternate;

// Keep earlier links to homepage sections working.
if (document.getElementById('about')) {
  const legacy = { '#papers': 'papers.html', '#grants': 'grants.html', '#teaching': 'teaching.html' };
  const destination = legacy[location.hash];
  if (destination) location.replace(destination + location.search);
}

const list = document.querySelector('.papers');
if (list) {
  const size = 10;
  const type = ['zh','en'].includes(params.get('type')) ? params.get('type') : 'all';
  const rows = Array.from(list.children);
  const matches = rows.filter(row => type === 'all' || row.dataset.type === type);
  const pages = Math.ceil(matches.length / size);
  const current = Math.min(pages, Math.max(1, parseInt(params.get('page'), 10) || 1));
  const start = (current - 1) * size;
  rows.forEach(row => row.hidden = true);
  matches.slice(start, start + size).forEach(row => row.hidden = false);
  list.start = start + 1;

  function address(filter, number) {
    const url = new URL('papers.html', location.href);
    if (english) url.searchParams.set('lang', 'en');
    if (filter !== 'all') url.searchParams.set('type', filter);
    if (number > 1) url.searchParams.set('page', number);
    return url;
  }

  document.querySelector('.count').textContent = english ? matches.length + ' papers' : '共 ' + matches.length + ' 篇';
  for (const tab of document.querySelectorAll('[data-filter]')) {
    tab.href = address(tab.dataset.filter, 1);
    if (tab.dataset.filter === type) tab.setAttribute('aria-current', 'true');
  }
  for (const pager of document.querySelectorAll('.pager')) {
    function add(number, text, label) {
      const link = document.createElement('a');
      link.textContent = text;
      link.setAttribute('aria-label', label);
      if (number === current) link.setAttribute('aria-current', 'page');
      if (number >= 1 && number <= pages) link.href = address(type, number);
      else link.setAttribute('aria-disabled', 'true');
      pager.append(link);
    }
    add(current - 1, '‹', english ? 'Previous page' : '上一页');
    for (let n = 1; n <= pages; n++) add(n, n, english ? 'Page ' + n : '第 ' + n + ' 页');
    add(current + 1, '›', english ? 'Next page' : '下一页');
  }
}
