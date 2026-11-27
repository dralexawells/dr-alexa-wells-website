# dralexawells.com

Vue 3 site for Alexa Wells, PsyD, PLLC. Every page is prerendered to static HTML at build time (vite-ssg), so search engines and AI assistants read the full text without running JavaScript. Hosted on Vercel; every push to `main` on GitLab deploys.

## Where things live

| To change | Edit |
| --- | --- |
| Phone, email, office town, licenses | `src/site.js` |
| Page text | `src/pages/*.vue` |
| Colors (light + dark) | `src/styles/theme.css` |
| Fonts, spacing, buttons | `src/styles/base.css` |
| Header menu | `src/components/SiteHeader.vue` |
| Footer | `src/components/SiteFooter.vue` |
| Search-engine business data | `src/schema.js` |
| AI assistant summary | `public/llms.txt` |
| Redirects, security headers | `vercel.json` |

Adding a page: create it in `src/pages/`, add it to `src/routes.js`, and add its path to `pages` in `src/site.js` so it lands in the sitemap.

## Commands

```bash
npm install        # first time, or after pulling changes
npm run dev        # local preview with live reload at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Publishing

```bash
git add -A
git commit -m "Describe the change"
git push
```

Vercel builds and deploys within a minute or two of the push.

## Keeping it up to date

Once a month (or when GitHub/GitLab emails a security notice):

```bash
npm outdated       # see what's behind
npm update         # safe minor/patch updates
npm audit          # check for known vulnerabilities
npm run build      # confirm it still builds
```

Major version bumps (for example Vite 8 to 9) can need code changes; do them one package at a time and run `npm run build` after each. The Node version is pinned in `.nvmrc` (currently 24 LTS); `package.json` `engines` tells Vercel which Node to use.

## Accessibility

Target is WCAG 2.2 AA. Before publishing a design change, check both themes with the WAVE browser extension. Colors in `theme.css` are contrast-checked; accent and secondary colors are decoration only and must not be used for text.
