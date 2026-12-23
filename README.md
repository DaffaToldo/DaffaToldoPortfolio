# Daffa Toldo · Portfolio

Personal portfolio for **Muhammad Daffa Toldo Dharmawan** covering **Product Design**, **Brand Identity**, and **Quality Assurance**.

- **Stack**: Vite, React, Vanilla CSS design tokens, Geist & Geist Mono, Motion, Lenis, Marked, and Sveltia CMS (`/admin`).
- **Design spec**: see [`DESIGN.md`](./DESIGN.md).

## Local development

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run lint
npm run build
npm run preview
```

## Deploy to Vercel (recommended)

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with your GitHub account.
2. Select `DaffaToldo/DaffaToldoPortfolio` and click **Import**.
3. Keep the detected defaults (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`) and click **Deploy**.
4. Once deployed, update `site_url` and `display_url` in `public/admin/config.yml` if your Vercel domain differs from `https://daffatoldo.vercel.app`.

`vercel.json` is preconfigured so `/work/<slug>` routes work on direct refresh and `/admin` serves the CMS.

## Using the CMS (`/admin`)

All content lives as JSON files inside [`content/`](./content) and uploaded media inside [`public/uploads/`](./public/uploads). Every save in `/admin` commits directly to `main` on GitHub, and Vercel automatically rebuilds the live site in ~1 minute.

### One-time GitHub token setup

Because the CMS talks directly to the GitHub API from your browser without a third-party OAuth server, sign in with a **Fine-grained Personal Access Token** scoped only to this repository:

1. Open [GitHub Fine-grained tokens](https://github.com/settings/personal-access-tokens/new).
2. Name the token `Portfolio CMS` and choose an expiration.
3. Under **Repository access**, select **Only select repositories** and pick `DaffaToldo/DaffaToldoPortfolio`.
4. Under **Repository permissions**, set **Contents** to **Read and write** (`Metadata: Read-only` is checked automatically).
5. Click **Generate token** and copy it.
6. Visit `https://<your-domain>/admin`, click **Sign In with GitHub Using Access Token** (or **Sign in with token**), and paste the token. Your browser remembers it locally.

### What you can edit in `/admin`

- **Projects**: add, reorder, or edit Product, Brand Identity, and QA case studies, cover images, gallery images, highlights, tools, and external links (GitHub, Figma, Google Sheets, Dribbble, live URLs).
- **UI Explorations**: manage the Sogee UI shot gallery under the Product tab.
- **References**: add quotes from coworkers or leads. While this collection is empty, the References block stays hidden automatically.
- **Experience**: manage the collapsible work history ledger.
- **Site Settings**: update the hero greeting, headline, subtitle, availability toggle, About portrait & story, resume PDFs, social links, and footer copy.
