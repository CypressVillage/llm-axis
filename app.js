const topics = {
  all: '全部', architecture: '模型架构', training: '预训练与微调', alignment: '后训练与对齐',
  generation: '检索与工具', serving: '推理与部署', reasoning: '推理能力'
};
const events = document.querySelector('#events');
const filters = document.querySelector('#filters');
const yearNav = document.querySelector('#years');
const searchBox = document.querySelector('#search');
const siteHeader = document.querySelector('.site-header');
let selected = 'all';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function externalLink(href, className, text) {
  const link = element('a', className, text);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function eventFor(paper, firstInYear) {
  const event = element('article', 'event');
  if (firstInYear) event.id = `year-${paper.date.slice(0, 4)}`;
  const time = element('time', '', paper.date);
  time.dateTime = paper.date.replace('.', '-');
  const dot = element('span', 'event-dot');
  dot.setAttribute('aria-hidden', 'true');
  const card = element('div', 'paper-card');
  const top = element('div', 'paper-top');
  top.append(element('span', `tag ${paper.cat}`, topics[paper.cat]), element('span', '', paper.org));
  const citation = externalLink(paper.url ?? `https://arxiv.org/abs/${paper.id}`, 'paper-link');
  citation.setAttribute('aria-label', `原论文：${paper.paper}（新标签页）`);
  citation.innerHTML = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 1.8h5.2L12 4.6v9.6H4zM9 1.8V5h3M6 8h4m-4 2.6h4" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const title = element('span', '', paper.paper);
  title.lang = 'en';
  const arrow = element('span', 'arrow', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  citation.append(title, arrow);
  const usage = element('div', 'usage');
  usage.append(element('b', '', paper.context ? '应用语境' : '落地案例'), element('span', '', paper.use));
  card.append(top, element('h3', '', paper.name), element('p', '', paper.desc), citation, usage);
  event.append(time, dot, card);
  return event;
}

function resetFilters() {
  selected = 'all';
  searchBox.value = '';
  showResults();
  searchBox.focus();
}

function showResults() {
  render();
  const heading = document.querySelector('#timeline-title');
  const top = heading.getBoundingClientRect().top;
  if (top < siteHeader.offsetHeight || top > window.innerHeight - 140) {
    document.querySelector('#timeline').scrollIntoView({ behavior: 'instant' });
  }
}

function render() {
  const terms = searchBox.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matching = papers.filter(paper => {
    if (selected !== 'all' && selected !== paper.cat) return false;
    const haystack = [paper.date, paper.name, topics[paper.cat], paper.org, paper.paper, paper.id, paper.desc, paper.use].join(' ').toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
  filters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.topic === selected)));
  const fragment = document.createDocumentFragment();
  const years = new Set();
  for (const paper of matching) {
    const year = paper.date.slice(0, 4);
    fragment.append(eventFor(paper, !years.has(year)));
    years.add(year);
  }
  if (!matching.length) {
    const empty = element('div', 'empty');
    const reset = element('button', '', '清空筛选');
    reset.addEventListener('click', resetFilters);
    empty.append(element('p', '', '没有找到匹配的里程碑。试试其他关键词，或清空筛选。'), reset);
    fragment.append(empty);
  }
  events.replaceChildren(fragment);
  yearNav.replaceChildren(...[...years].map(year => {
    const link = element('a', '', year);
    link.href = `#year-${year}`;
    return link;
  }));
  yearNav.closest('aside').hidden = !years.size;
  updateYear();
}

function updateYear() {
  const links = [...yearNav.querySelectorAll('a')];
  const threshold = siteHeader.offsetHeight + 34;
  const current = links.filter(link => document.getElementById(link.hash.slice(1)).getBoundingClientRect().top <= threshold).at(-1) ?? links[0];
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

Object.entries(topics).forEach(([key, name]) => {
  const button = element('button', 'filter', name);
  button.type = 'button';
  button.dataset.topic = key;
  button.addEventListener('click', () => { selected = key; showResults(); });
  filters.append(button);
});
searchBox.addEventListener('input', showResults);
searchBox.addEventListener('keydown', event => {
  if (event.key === 'Escape' && searchBox.value) { searchBox.value = ''; showResults(); }
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey && !event.target.closest('input, textarea, select, [contenteditable]')) {
    event.preventDefault();
    searchBox.focus();
  }
});
let scheduled = false;
window.addEventListener('scroll', () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => { scheduled = false; updateYear(); });
}, { passive: true });
render();
function syncHeaderHeight() {
  document.documentElement.style.setProperty('--header-height', `${siteHeader.offsetHeight}px`);
  updateYear();
}
syncHeaderHeight();
new ResizeObserver(syncHeaderHeight).observe(siteHeader);
if (location.hash.startsWith('#year-')) document.getElementById(location.hash.slice(1))?.scrollIntoView();

// Parametric wireframe for the hero, drawn locally without an image dependency.
const mesh = document.querySelector('#mesh');
function project(u, v) {
  const r = 1 + .19 * Math.sin(3 * u + 2 * v) * Math.cos(v) ** 2 + .12 * Math.sin(4 * v - u);
  const x = 150 * r * Math.cos(v) * Math.cos(u);
  const y = 105 * r * Math.sin(v);
  const z = 120 * r * Math.cos(v) * Math.sin(u);
  const yy = .89 * y + .46 * z;
  const depth = -.46 * y + .89 * z;
  return [266 + (.93 * x + .36 * yy) * (1 + depth / 850), 161 + (-.36 * x + .93 * yy) * (1 + depth / 850), depth];
}
function wire(points, width) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join(''));
  path.setAttribute('stroke-width', width);
  path.setAttribute('opacity', Math.min(.72, Math.max(.16, .38 + points.reduce((sum, p) => sum + p[2], 0) / points.length / 310)));
  mesh.append(path);
}
for (let i = 0; i < 38; i++) wire(Array.from({length: 65}, (_, j) => project(i * Math.PI / 19, (j / 64 - .5) * Math.PI)), .74);
for (let i = 1; i < 25; i++) {
  const points = Array.from({length: 121}, (_, j) => project(j * Math.PI / 60, (i / 25 - .5) * Math.PI));
  for (let j = 0; j < 120; j += 20) wire(points.slice(j, j + 21), .8);
}
