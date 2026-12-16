const params = new URLSearchParams(location.search);
const english = params.get('lang') === 'en';
if (english) {
  document.documentElement.lang = 'en';
  const title = document.querySelector('h1.wrap [lang="en"]');
  document.title = title ? title.textContent + ' | Hongyun Zheng' : 'Hongyun Zheng · 郑宏运 | Huazhong Agricultural University';
  for (const link of document.querySelectorAll('nav a, .brand')) link.search = '?lang=en';
}

for (const link of document.querySelectorAll('#language a')) {
  const url = new URL(location.href);
  if (link.hreflang === 'en') url.searchParams.set('lang', 'en');
  else url.searchParams.delete('lang');
  link.href = url;
  if (link.hreflang === (english ? 'en' : 'zh')) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
}

// Keep earlier links to homepage sections working.
if (document.getElementById('about')) {
  const legacy = { '#papers': 'papers.html', '#grants': 'grants.html', '#teaching': 'teaching.html' };
  const destination = legacy[location.hash];
  if (destination) location.replace(destination + location.search);
}

const publications = document.getElementById('papers');
if (publications) {
  const requested = params.get('section');
  const section = ['chapters', 'media'].includes(requested) ? requested : 'journals';
  for (const tab of publications.querySelectorAll('[data-section]')) {
    const url = new URL(location.href);
    url.hash = '';
    if (tab.dataset.section === 'journals') url.searchParams.delete('section');
    else url.searchParams.set('section', tab.dataset.section);
    tab.href = url;
    if (tab.dataset.section === section) tab.setAttribute('aria-current', 'page');
    document.getElementById(tab.dataset.section).hidden = tab.dataset.section !== section;
  }
  publications.querySelector('.journal-tools').hidden = section !== 'journals';
  publications.querySelector('.bottom').hidden = section !== 'journals';
}

const list = document.getElementById('journals');
if (list && !list.hidden) {
  const size = 10;
  const type = ['zh','en'].includes(params.get('type')) ? params.get('type') : 'all';
  const rows = Array.from(list.children);
  const matches = rows.filter(row => type === 'all' || row.dataset.type === type);
  const pages = Math.ceil(matches.length / size);
  const current = Math.min(pages, Math.max(1, parseInt(params.get('page'), 10) || 1));
  const start = (current - 1) * size;
  list.start = start + 1;
  rows.forEach(row => row.hidden = true);
  matches.slice(start, start + size).forEach(row => row.hidden = false);

  function address(filter, number) {
    const url = new URL('papers.html', location.href);
    if (english) url.searchParams.set('lang', 'en');
    if (filter !== 'all') url.searchParams.set('type', filter);
    if (number > 1) url.searchParams.set('page', number);
    return url;
  }

  for (const tab of document.querySelectorAll('[data-filter]')) {
    tab.href = address(tab.dataset.filter, 1);
    if (tab.dataset.filter === type) tab.setAttribute('aria-current', 'true');
  }
  const pager = document.querySelector('.pager');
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
