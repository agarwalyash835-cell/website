# grovix.co.in

The website of Grovix Ventures Private Limited. Static HTML, one stylesheet, one script, no framework and no build step on the host.

## Structure

- `tools/pages.mjs` holds the content of every page. `tools/build.mjs` holds the shared layout (head, navigation, footer) and writes the pages.
- `assets/site.css` is the design system. `assets/site.js` runs the navigation, the hero visual, the Cinemity screen explorer, the workflow diagram and the contact form.
- `assets/fonts/` holds the self-hosted fonts (Geist, Geist Mono, Instrument Serif, Lexend Exa), each under the SIL Open Font License; the licence files sit beside them.
- `assets/cinemity/` holds the Cinemity mark and real product screens. The mark is the owner's artwork and must not be redrawn.
- `vercel.json` sets clean URLs, redirects and headers.

## Editing

Edit `tools/pages.mjs`, then run:

```bash
node tools/build.mjs
```

Commit the regenerated HTML with the change. Do not edit the generated `index.html` files by hand.

## Content rules

Every statement on the site must be something the company can show to be true. Do not add customers, partners, revenue, user numbers, team members, awards or certifications that have not been verified, and do not state that the company is DPIIT recognised unless the certificate has been issued.

## Contact form

The form posts to FormSubmit, which forwards to the address set as `CONTACT_EMAIL` in `assets/site.js`. A hidden honeypot field blocks simple bots, and a mail link is offered if the request fails.
