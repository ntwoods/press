# Poonam Printing Press

Premium React + Vite landing website for **Poonam Printing Press**.

- Proprietor: **Mr. Sanjay Sharma**
- Mobile: **+91-9411653662**

## Tech Stack

- React 18
- Vite 5
- Framer Motion
- Lucide React Icons
- Custom CSS (component-friendly, modular styling approach)

## Project Structure

```txt
.
|- .github/workflows/deploy.yml
|- public/
|- src/
|  |- components/
|  |- data/content.js
|  |- App.jsx
|  |- main.jsx
|  |- styles.css
|- index.html
|- package.json
|- vite.config.js
```

## Local Development

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Build production bundle

```bash
npm run build
```

4. Preview production build

```bash
npm run preview
```

## GitHub Pages Deployment

This repo includes a GitHub Actions workflow at:

- `.github/workflows/deploy.yml`

### Steps

1. Push code to `main` branch.
2. In GitHub repo settings, enable **Pages** and set source to **GitHub Actions**.
3. Workflow will build and deploy `dist` automatically.

## Vite Base Path Behavior

`vite.config.js` auto-detects GitHub Actions environment and sets base path using:

- `GITHUB_REPOSITORY` -> repo name -> `/<repo-name>/`

So for production builds in GitHub Actions, assets resolve correctly on GitHub Pages.

If deploying elsewhere, Vite uses:

- `/` as base path

## Content + Design Customization

- Edit brand/business data in `src/data/content.js`.
- Update section compositions in `src/components/`.
- Tweak premium visual tokens in `src/styles.css`:
  - Colors
  - Gradients
  - Shadows
  - Typography
  - Responsive breakpoints

## Notes

- Frontend-only implementation (no backend, no API dependency).
- Contact actions use direct `tel:` and WhatsApp links.
