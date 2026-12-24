/** Project cards, the "More work" list and the area filter. Content comes from data.js. */
const LINK_LABELS = { demo: 'Live demo', paper: 'Paper', notebook: 'Notebook', github: 'GitHub' };
const detailUrl = (p) => `project-detail.html?slug=${p.slug}`;

function projectLinks(project) {
  return Object.entries(LINK_LABELS)
    .filter(([key]) => project.links[key])
    .map(([key, label]) => `<a class="btn" href="${project.links[key]}" target="_blank" rel="noopener">${label}</a>`)
    .join('');
}

const cardTemplate = (p) => `
  <a class="card" href="${detailUrl(p)}">
    <img src="../img/${p.image}" alt="${p.alt}" width="1280" height="800" />
    <div class="card-body">
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <p class="card-result">${p.result}</p>
      <p class="card-tools">${p.tags.join(', ')}</p>
    </div>
  </a>`;

const rowTemplate = (p) => `
  <li><a href="${detailUrl(p)}"><h3>${p.title}</h3><p>${p.summary}</p></a></li>`;

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('[data-project-grid]');
  if (!grid) return;
  const list = document.querySelector('[data-project-list]');

  const show = (projects) => {
    grid.innerHTML = projects.filter((p) => p.image).map(cardTemplate).join('');
    if (!list) return;
    const rest = projects.filter((p) => !p.image);
    list.innerHTML = rest.length ? `<h2>More work</h2><ul class="project-list">${rest.map(rowTemplate).join('')}</ul>` : '';
  };
  show(PROJECTS);

  const bar = document.querySelector('[data-filter-bar]');
  if (!bar) return;
  const inArea = (area) => (area === 'All' ? PROJECTS : PROJECTS.filter((p) => p.area === area));
  bar.innerHTML = ['All', ...new Set(PROJECTS.map((p) => p.area))]
    .map((a, i) => `<button class="filter-btn" aria-pressed="${!i}" data-area="${a}">${a} (${inArea(a).length})</button>`)
    .join('');
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    bar.querySelectorAll('.filter-btn').forEach((b) => b.setAttribute('aria-pressed', b === btn));
    show(inArea(btn.dataset.area));
  });
});
