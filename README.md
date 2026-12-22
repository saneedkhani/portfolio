# Portfolio: Saneed Ullah

My personal portfolio website: a dark, "log/index"-style site that presents my Data Science and AI engineering projects as numbered records (IDX/01–08), with filterable tags and a case-study page for each project.

**Live site:** https://saneedkhani.github.io/portfolio/

## Pages

| Page | What it shows |
|---|---|
| **Home** | Short intro, focus areas (RAG, distributed vector search, agentic systems), skills grid and featured projects |
| **Projects** | Every project as an index card, filterable by tag |
| **Project detail** | Case study for one project: problem, approach, stack, results and links (`project-detail.html?slug=…`) |
| **About** | Profile and interests |
| **Contact** | Contact form and links |

## Projects featured

PrivVerify (final-year project, in progress) · AI Scholar Chatbot · Distributed ANN Search · Meeting-to-Action Pipeline · Transformer RAG From Scratch · Viral Trend Prediction (co-authored paper) · Dropout Risk Prediction · Agentic AI Systems (strategic report)

## Tech stack

- Plain **HTML, CSS and JavaScript**, with no framework and no build step
- CSS split into `base.css` (tokens and typography), `layout.css` and `components.css`
- Project cards and detail pages are rendered from one data file, `frontend/js/data.js`
- Responsive layout with a mobile navigation toggle
- Hosted on **GitHub Pages**

## Run it locally

```bash
git clone https://github.com/saneedkhani/portfolio.git
cd portfolio
python -m http.server 8000
```

Open http://localhost:8000. The root `index.html` redirects to `frontend/html/index.html`.

## Add or edit a project

All project content is in `frontend/js/data.js`. Each entry looks like this:

```js
{
  idx: '01',
  slug: 'privverify',          // used in project-detail.html?slug=privverify
  title: 'PrivVerify',
  status: 'In progress — Final Year Project',
  featured: true,              // shown on the home page
  summary: '...',
  tags: [...],                 // used by the tag filter
  ledger: [['Key', 'Value']],  // key facts shown on the card
  links: {...},
}
```

## Project structure

```
portfolio/
├── index.html                 # redirects to frontend/html/index.html
└── frontend/
    ├── html/                  # index, projects, project-detail, about, contact
    ├── css/                   # base, layout, components
    ├── js/
    │   ├── data.js            # project and skills data
    │   ├── render-projects.js # index cards and tag filter
    │   ├── project-detail.js  # case-study page
    │   └── main.js            # nav toggle, skills grid
    └── favicon/
```

## Roadmap

- [ ] Django REST backend: serve projects from `GET /api/projects/` instead of `data.js`
- [ ] Connect the contact form. It **does not send messages yet**, so use LinkedIn or GitHub to reach me for now.

## Author

**Saneed Ullah**, Data Science, FAST-NUCES Islamabad · [GitHub](https://github.com/saneedkhani) · [LinkedIn](https://www.linkedin.com/in/saneed-ullah-7596352a4)
