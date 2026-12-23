# abdullahz.dev

Personal site of Abdullah Al-Sharaan, in Arabic (`/`) and English (`/en/`), with light and dark themes. Built with Astro and deployed to Cloudflare Workers.

- `src/content.ts`: all text, projects and certificates, in both languages. Edit this to change what the site says.
- `src/drawings.ts`: the one-wire line drawings.
- `src/components/`: the home (story) and projects pages, shared by both languages.
- `public/certificates/`: certificate images.

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build to `./dist/` |
| `npm run check` | Build, type-check and dry-run the deploy |
| `npm run deploy` | Deploy the build to Cloudflare |
