# Portfolio: Saneed Ullah

My personal website: projects, skills and GitHub stats.

**Live site:** https://saneedkhani.github.io/portfolio/

## Pages

| Page | What it shows |
|---|---|
| **Home** | Short intro, headline GitHub numbers, selected projects and skills |
| **Projects** | Every project, filterable by area |
| **Project detail** | Problem, approach, result and links (`project-detail.html?slug=…`) |
| **Skills** | Each skill, linked to the projects where it was used |
| **Stats** | Contribution calendar, languages and recently updated repositories |
| **About**, **Contact** | Profile and links |

Plain HTML, CSS and JavaScript, with no framework and no build step. Hosted on GitHub Pages.

## Run it locally

```bash
git clone https://github.com/saneedkhani/portfolio.git
cd portfolio
python -m http.server 8000
```

Open http://localhost:8000.

## Edit the content

Projects and skills are in `frontend/js/data.js`. The fields are explained at the top of that file.

## Where the stats come from

A daily GitHub Action in [saneedkhani/saneedkhani](https://github.com/saneedkhani/saneedkhani) rebuilds
`assets/stats.json`, and the stats page loads that file. If it cannot be loaded, the page shows the copy in
`frontend/js/stats-snapshot.js`.

## Author

**Saneed Ullah**, Data Science, FAST-NUCES Islamabad · [GitHub](https://github.com/saneedkhani) · [LinkedIn](https://www.linkedin.com/in/saneed-ullah-7596352a4)
