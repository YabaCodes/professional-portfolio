# Professional Portfolio

[yeabsramekdim.com](https://yeabsramekdim.com/) is Yeabsra Mekdim’s one-page engineering résumé. It covers the equipment development lifecycle, project and team leadership, and an interactive assembly machine schematic, alongside career experience, credentials, publications, and a patent.

The repository’s release manifest is **v1.10.0**, with publication enabled. The site uses Astro static output and GitHub Pages at the custom domain root. Deployment is manual and requires owner approval. See the [changelog](CHANGELOG.md) and [release process](docs/RELEASE_PROCESS.md).

## Development

Use Node.js 24 LTS (`nvm use`) and install from the lockfile.

```sh
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run check` | Astro and TypeScript diagnostics |
| `npm run test:unit` | Content integrity and publication-gate tests |
| `npm run test:design` | Color and contrast checks |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run test:build` | Static output integrity and artifact budgets |
| `npm run test:mvp` | Approved content, contact, and résumé checks |
| `npm run test:production-prep` | Metadata, canonical URL, indexing, and release asset checks |
| `npm run test:links` | Internal links, fragments, and assets |
| `npm run test:responsive` | Browser layout, keyboard, accessibility, and interaction checks |
| `npm run test:performance` | Local browser timings and layout diagnostics |

Run the static output and browser checks after a build. Install Chromium for the browser checks with `npx playwright install chromium`. CI runs the full suite. Local browser timings are lab measurements.

The production build excludes the internal design specimen. The public contact options are LinkedIn and email. The profile links to the approved two-page CV.

See [AGENTS.md](AGENTS.md) and the [content governance rules](docs/CONTENT_GOVERNANCE.md) before contributing.
