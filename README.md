# Guidepost — online site (GitHub Pages)

Author: Dr. Jorge O. Nelson
Partner Development Manager: Jan Anders Nelson

Establish the goal. Track the growth. Guide by the side.

This folder is the primary Guidepost site, built for GitHub Pages
(`.nojekyll` included; any static host works). The former Google Site is
retired to a pointer here once this site is verified live; it is not
deleted by this build.

Pages: `index.html` (home), `about.html`, `app.html` (the app, native
full-screen — gauges, interview wizards, student teacher mode, DIEP
output), `documents.html` (dissertation, 1993 paper, SOAR, Guidepost
documents), `curriculum.html` (teacher-certification curriculum prepared
by Dr. Jorge O. Nelson, Author, with slide deck), `languages.html`
(48 languages).

Navigation is a hamburger drawer on phone and desktop, with linked-text
actions. The language dropdown (48 languages) is in the header on every
page; translations load one language at a time from
`assets/locales/<code>.json`, so first load stays small:

- Home first load: 32.9 KB (HTML + CSS + JS)
- App first load: 353.0 KB (HTML + CSS + JS), plus one locale
  file (~170–220 KB) only when a non-English language is chosen
- The single-file offline prototype remains separate
  (`guidepost-prototype.html`, ~9.5 MB with all languages inline)

Honest status: the app, navigation, credits, and tagline are fully
translated (machine-assisted, pending native-speaker review, not
certified); long site page text is English for now. Demo data is labeled
synthetic and is not real students. Counselor notes never enter the app.
A DIEP is not a special-education IEP and does not replace one.

Rebuild: `cd app && npm run build:site` (runs accessibility, i18n parity,
and UX locale gates; fails on regression or broken internal links).
Deploy: publish this folder as a static site. Nothing here needs a server.
