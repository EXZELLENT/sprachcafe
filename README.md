# Sprach Café Berlin

Static site for https://sprachcafe.exzellent.co, served by GitHub Pages from `main` (root).
No build step: `index.html`, `styles.css`, two legal pages, `logo.svg`.

- Preview locally: `node scripts/serve.mjs` then open http://localhost:4173
- Registration: set `WEB3FORMS_KEY` at the bottom of `index.html` (free key from web3forms.com).
  Until it is set, the form asks people to email instead.
- DNS: GoDaddy CNAME `sprachcafe` -> `exzellent.github.io`
- Dates and places: edit the `EVENT` object at the top of the script in `index.html` (time, price, and each city with its venue and list of dates). Past dates disappear by themselves.
- Share links: `?date=2026-12-12` opens the form on that date, `?pass=SC-GLD-0002` fills in a VIP pass.
- VIP passes: once a holder activates the pass in the form, they have two days to pay for Sprachwerk and keep the discount (`PASS_PAY_DAYS` in `index.html`). The signup email you receive carries the pay-by date as `pass_pay_by`; the seat stays reserved either way.
- Fonts are self-hosted in `fonts/` (Bricolage Grotesque and Hanken Grotesk, both SIL Open Font License). Nothing loads from Google.
- Picture book (the "rate mal" section): 50 pictures = 100 pages, all in `book.js`. Each entry has the German question and answer, the English for both, the close-up (`z: [zoom, x, y, turn]` on the 400 x 300 drawing) and the drawing itself. Add, remove or reorder entries there; the page count follows.
