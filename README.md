# Kiruthika Subramanian Portfolio

A React, TypeScript, and Vite portfolio highlighting software engineering experience and a growing focus on AI and Generative AI.

## Development

```powershell
npm install
npm run dev
```

## Validation

```powershell
npm run lint
npm run build
```

## Personal content

Update the typed profile and social links in `src/data/profile.ts`.
Confirm existing employers, projects, certifications, and achievements before
adding or publishing changes; include only verified facts.

Use `PORTFOLIO_CONTENT_QUESTIONNAIRE.md` to prepare verified updates for each
portfolio page.

## Deploy to GitHub Pages

The `main` branch deploys automatically through `.github/workflows/deploy.yml`.
In the repository, open **Settings → Pages** and set the publishing source to
**GitHub Actions**. Each successful push to `main` publishes the site at:

`https://kiruthika-software-dev.github.io/Portfolio_Website/`

The Vite base path, logo asset paths, and router are configured for this
repository URL. The workflow also publishes a fallback page so direct links to
portfolio routes continue to load on GitHub Pages.
