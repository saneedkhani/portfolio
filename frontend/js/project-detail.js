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

  mount.innerHTML = `
    <a href="projects.html" class="back-link">← All projects</a>
    <span class="card-status">${project.status}</span>
    <h1>${project.title}</h1>
    <p class="lead">${project.summary}</p>
    <div class="card-tags">${tagList(project)}</div>
    <div class="card-ledger">${ledgerRows(project)}</div>
    <div class="card-links">${links || '<span>The code for this project is not public.</span>'}</div>
    ${sections}`;
});
