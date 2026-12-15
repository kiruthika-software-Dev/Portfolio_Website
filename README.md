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

## Contact form and Google Sheets

The home and contact-page forms save submissions to a private Google Sheet
through Google Apps Script. Direct email and social links remain available.

1. Create a Google Sheet for portfolio messages and copy its ID from the URL.
2. Open `google-apps-script/Code.gs` in a text editor, replace
   `REPLACE_WITH_SPREADSHEET_ID` with the Sheet ID, and paste the code into a new
   Apps Script project.
3. In Apps Script, choose **Deploy → New deployment → Web app**, set **Execute
   as** to yourself and **Who has access** to **Anyone**, then deploy and
   authorize the spreadsheet access. Copy the deployed URL ending in `/exec`.
4. For local development, create `.env.local` from `.env.example`, set
   `VITE_GOOGLE_SHEETS_WEB_APP_URL` to that URL, then restart Vite.
5. For GitHub Pages, add a repository Actions variable named
   `VITE_GOOGLE_SHEETS_WEB_APP_URL` with the same URL under **Settings →
   Secrets and variables → Actions → Variables**. Push a commit to rebuild and
   deploy the site.

Keep the Sheet private. The web-app URL is public so visitors can submit without
signing in; the Apps Script validates fields, filters a honeypot, rate-limits
repeat submissions by email, and stores text without interpreting spreadsheet
formulas. Until the URL is configured, submissions show an error and direct
email remains available.
