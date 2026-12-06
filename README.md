# Sprach Café Berlin

Static site for https://sprachcafe.exzellent.co, served by GitHub Pages from `main` (root).
No build step: `index.html`, `styles.css`, two legal pages, `logo.svg`.

- Preview locally: `node scripts/serve.mjs` then open http://localhost:4173
- Registration: set `WEB3FORMS_KEY` at the bottom of `index.html` (free key from web3forms.com).
  Until it is set, the form asks people to email instead.
- DNS: GoDaddy CNAME `sprachcafe` -> `exzellent.github.io`
- Next event: change the date, times and place in `index.html` (search for "7 Dec") and `EVENT_NAME`.
