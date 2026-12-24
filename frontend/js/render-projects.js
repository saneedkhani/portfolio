/** Project cards, project links and the area filter. Content comes from data.js. */
const LINK_LABELS = { demo: 'Live demo', paper: 'Paper', notebook: 'Notebook', github: 'GitHub' };

function projectLinks(project) {
  return Object.entries(LINK_LABELS)
    .filter(([key]) => project.links[key])
    .map(([key, label]) => `<a href="${project.links[key]}" target="_blank" rel="noopener">${label}</a>`)
    .join('');
}

const tagList = (project) => project.tags.map((t) => `<span class="tag">${t}</span>`).join('');

const ledgerRows = (project) =>
  project.ledger.map(([k, v]) => `<div class="row"><span>${k}</span><span>${v}</span></div>`).join('');

function cardTemplate(project) {
  return `
    <article class="card">
      <span class="card-status">${project.status}</span>
      <h3><a href="project-detail.html?slug=${project.slug}">${project.title}</a></h3>
      <p>${project.summary}</p>
      <div class="card-tags">${tagList(project)}</div>
      <div class="card-ledger">${ledgerRows(project)}</div>
      <div class="card-links">
        <a href="project-detail.html?slug=${project.slug}" aria-label="Details of ${project.title}">Details</a>
        ${projectLinks(project)}
      </div>
    </article>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('[data-project-grid]');
  if (!grid) return;
  const show = (list) => { grid.innerHTML = list.map(cardTemplate).join(''); };
  show(grid.dataset.projectGrid === 'featured' ? PROJECTS.filter((p) => p.featured) : PROJECTS);

  const bar = document.querySelector('[data-filter-bar]');
  if (!bar) return;
  const count = (area) => PROJECTS.filter((p) => p.area === area).length;
  const areas = [...new Set(PROJECTS.map((p) => p.area))];
  bar.innerHTML = [['All', PROJECTS.length], ...areas.map((a) => [a, count(a)])]
    .map(([a, n], i) => `<button class="filter-btn ${i ? '' : 'active'}" aria-pressed="${!i}" data-area="${a}">${a} (${n})</button>`)
    .join('');
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    bar.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });
    const area = btn.dataset.area;
    show(area === 'All' ? PROJECTS : PROJECTS.filter((p) => p.area === area));
  });
});
