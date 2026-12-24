document.addEventListener('DOMContentLoaded', () => {
  const mount = document.querySelector('[data-project-detail]');
  const slug = new URLSearchParams(window.location.search).get('slug');
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    document.title = 'Project not found | Saneed Ullah';
    mount.innerHTML = '<h1>Project not found</h1><p class="lead">The link may be old. <a class="text-link" href="projects.html">See all projects</a></p>';
    return;
  }

  document.title = `${project.title} | Saneed Ullah`;
  const sections = (project.details || [])
    .map(([heading, text]) => `<section class="detail-part"><h2>${heading}</h2><p>${text}</p></section>`)
    .join('');
  const links = projectLinks(project);

  const facts = project.ledger
    .map(([k, v]) => `<div class="row"><span>${k}</span><span>${v}</span></div>`)
    .join('');

  mount.innerHTML = `
    <a href="projects.html" class="back-link">← All projects</a>
    <h1>${project.title}</h1>
    <p class="lead">${project.summary}</p>
    <div class="actions">${links || '<p>The code for this project is not public.</p>'}</div>
    ${project.image ? `<img class="detail-image" src="../img/${project.image}" alt="${project.alt}" width="1280" height="800" />` : ''}
    <div class="facts">
      <div class="row"><span>status</span><span>${project.status}</span></div>
      ${facts}
      <div class="row"><span>built with</span><span>${project.tags.join(', ')}</span></div>
    </div>
    ${sections}`;
});
