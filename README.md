# Suryansh Gupta — Personal Portfolio

Multi-page personal portfolio built with React, TypeScript, Vite, React Router, and modular CSS.

## Pages

- **Home (`/`)** — Focused introduction, profile placeholder, primary calls to action, and quick navigation overview.
- **About (`/about`)** — Background, education (`Ajay Kumar Garg Engineering College`, B.Tech IT), cybersecurity focus areas, and resume download.
- **Projects (`/projects`)** — Technical projects with scope, technologies, skills, and GitHub repository links.
- **Experience (`/experience`)** — Chronological internships and campus roles.
- **Skills (`/skills`)** — Categorized technical skills across domains, tools, languages, operating systems, and platforms.
- **Certifications (`/certifications`)** — Verified certifications, training, simulations, and hands-on lab achievements.
- **Contact (`/contact`)** — Direct contact channels (email copy + `mailto:`, LinkedIn, GitHub) and validated message composer.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- React Router DOM 7
- Lucide React
- CSS Modules + CSS custom properties

## Project Structure

```text
suryansh-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   ├── Layout.tsx
│   │   │   └── Navbar.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Container.tsx
│   │       ├── PageHeader.tsx
│   │       ├── ProjectCard.tsx
│   │       └── Tag.tsx
│   ├── data/
│   │   ├── certifications.ts
│   │   ├── experience.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── hooks/
│   │   └── useDocumentTitle.ts
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Home.tsx
│   │   ├── NotFound.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell where script execution policies restrict `npm.ps1`, run `npm.cmd install` and `npm.cmd run dev`.

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub (`suryanshsec07`).
2. Import the repository in the Vercel dashboard.
3. Keep the default Vite framework settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. `vercel.json` is included so direct refreshes on client routes (such as `/projects` or `/experience`) rewrite cleanly to `/index.html`.
5. Bind custom domain `suryanshgupta.com` in **Project Settings → Domains**.

## Updating Profile Assets

- Replace `public/resume.pdf` with any updated PDF resume (keep the filename or update `profile.resumePath` in `src/data/profile.ts`).
- To update the homepage portrait photo, replace `src/assets/profile.jpg`.
