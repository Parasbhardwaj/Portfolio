# Paras Bhardwaj — Portfolio

A responsive portfolio built with React and Vite. It showcases experience, selected projects, skills, and a downloadable full stack resume.

## Development

Use a Node.js version supported by Vite (Node.js 20.19+ or 22.12+).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create the production site in `dist`, and `npm run preview` to preview that build locally.

## Deployment

The GitHub Actions workflow builds and deploys the `react` branch to [GitHub Pages](https://parasbhardwaj.github.io/Portfolio/). In the repository's **Settings → Pages**, set the source to **GitHub Actions**. Each push to `react` triggers a deployment.

The build uses relative asset paths, so `dist` can also be deployed to other static hosts or repository subdirectories.

The page is composed of React components in `src/portfolio/components`, with shared styles in `src/portfolio/styles.css`.
