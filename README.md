# Minseo Kang — Personal Portfolio

A responsive, single-page research and software portfolio for Minseo Kang, an undergraduate student at Korea Institute of Energy Technology (KENTECH).

## Product overview

The service helps research collaborators, recruiters, fellow students, and competition organizers quickly find Minseo's research interests, selected projects, awards, and contact details.

## Main features

- Responsive navigation to About, Research, Projects, Awards, and Contact
- Interactive project category filters and full-text search
- Empty-state feedback and reset button
- Direct GitHub repository links and email contact
- Copy-email interaction with status feedback
- Original canvas illustration respecting the reduced-motion setting
- Semantic HTML, labeled form controls, keyboard navigation, and responsive CSS

The illustration and visual project motifs are decorative, not photographs or measured research results.

## Technology

HTML5, CSS3, and vanilla JavaScript. There is no backend or database, no API key, and no dependency installation or build step. All files are self-contained.

## Run locally

From the project directory:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. Alternatively, open `index.html` directly.

## Deploy to Vercel

1. Create a GitHub repository and upload the contents of this folder.
2. In Vercel, choose **Add New → Project**, then import the repository.
3. Select **Other** as the framework preset. No build command or output directory override is needed.
4. Click **Deploy**.
5. Replace the placeholder below with the actual deployment URL after you have verified the site.

**Deployment URL:** Pending deployment by the repository owner.

## Project structure

```text
minseo-portfolio/
├── index.html
├── styles.css
├── script.js
├── assets/
│   └── favicon.png
├── README.md
└── vercel.json
```

## Development / testing checklist

- Verify navigation links and mobile menu.
- Filter Projects by Research, AI & ML, and Software.
- Search for a project by name or technology, then test an empty result and reset.
- Test email copying and the mailto link.
- Check external GitHub links after deployment for public visibility.

The content is based on Minseo's supplied GitHub profile and previously described research and project information. Repository visibility and award details should be reviewed by the owner before public deployment.
