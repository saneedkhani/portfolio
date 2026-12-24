document.addEventListener('DOMContentLoaded', () => {
  // mobile menu
  const toggle = document.querySelector('.navbar-toggle');
  const links = document.querySelector('.navbar-links');
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', links.classList.toggle('open'));
  });

  // skills: a short list on the home page, with project links on the skills page
  const mount = document.querySelector('[data-skills]');
  if (!mount) return;
  const projectLink = (slug) => {
    const p = PROJECTS.find((x) => x.slug === slug);
    return `<a href="project-detail.html?slug=${slug}">${p.title}</a>`;
  };
  mount.innerHTML = SKILLS.map((group) => (mount.dataset.skills === 'full'
    ? `<section class="skill-group"><h2>${group.cat}</h2><dl>${group.items
        .map((i) => `<div><dt>${i.name}</dt><dd>${i.used.map(projectLink).join('')}</dd></div>`).join('')}</dl></section>`
    : `<div class="skill-cell"><h3>${group.cat}</h3><ul>${group.items.map((i) => `<li>${i.name}</li>`).join('')}</ul></div>`
  )).join('');
});
