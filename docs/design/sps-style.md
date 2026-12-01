# The SPS style (v13, 30 Nov 2026)

One style for everything SPS-CARBON puts in front of a client: the website, the platform, the
e-mails and the documents (reports, proposals, attestations). The references the user named are
Shopify, Cloudflare, Anthropic and OpenAI: calm surfaces, real product, plain words, nothing added
for effect. This file is the reference; each product keeps its own code but follows these rules.

## 1. What the client should feel

| Moment | What they should think | What makes it happen |
| --- | --- | --- |
| First screen of the site | "This is a real product, made by serious people" | the real platform on screen, one clear sentence, two actions |
| Reading the offers | "I know which one is for me, and what I get" | three equal columns: *Pour vous si*, *Vous recevez*, the next step |
| Before contacting | "Nothing will surprise me" | the start in three steps, the price drivers, "proposition écrite après le cadrage" |
| First minutes in the platform | "I already see my situation" | open on the bilan's total and what is missing, not on an empty form |
| Every week in the platform | "It moves forward, and I know my next step" | progress made visible (sources received, checks closed), one next action per screen |
| Receiving a document | "I can put this in front of my direction" | the same type, colours and layout as the site; sources and limits stated |

Principles behind it (no tricks, no false urgency):

- **Show, then tell.** A real screen or a real document beats a sentence about it.
- **Remove the doubt before the click.** Say what happens next and what it costs to try (time, data,
  commitment). Never hide the next step.
- **One next action.** Every page, panel and e-mail ends on one clear action; the secondary one is a link.
- **Progress is a reward.** Show what is done (54 % received, 2 checks left), never only what is missing.
- **Honesty is the brand.** Fictional data is named as such; nothing is "certified" unless it is; no
  invented client, figure or testimonial.

## 2. Surfaces and colour

- Pages are light in the light version and dark in the dark version. Dark only in small touches
  in the light version (a button, a mark), never a large band.
- **The ledger, never a window** (1 Dec 2026, the user: floating white cards with shadows look
  generated). Content sits on the page itself: a block opens with a 2 px rule in the ink, rows
  are separated by hairlines (`--line`), lists are ledgers with named columns. This is the
  platform's own reading style (22 Nov 2026), so site and platform read as one product.
- No card, no drop shadow, no tinted box behind content, no photograph. Real screens are shown
  flat with one fine border and the corners of the platform's windows (`--r-s`).
- Kept on purpose: the hero's glass dashboard, the header bar and its drop-down menu, form controls.
- Colour always means something: viridian = where you are / act; green, amber, red = good, to check,
  problem; scope colours only in charts. No decorative gradient, glow or blurred photograph.

## 3. Type

- Headlines: Archivo (the brand kit's headline face), bold and slightly wide. Text: Mona Sans.
- Titles state what the block holds, in the firm's voice, without a final full stop. No slogan,
  no "X : Y" punchline, no three-part rhythm for effect.
- Reading text is dark enough to read without effort (`--ink-2` #22393f in light).

## 4. Layout

- One idea per section; a title, at most one line under it, then the content.
- Equal things get equal weight (the three formulas are three equal columns, the recommended one
  is named, not enlarged).
- What is common is said once (*Dans chaque formule*), what differs is compared (*Ce qui change*).
- Questions are listed open as Q./R., never hidden in an accordion.

## 5. Motion and icons

- Motion explains a change (a tab switches, a figure updates); it never decorates. Transform and
  opacity only, medium pace, still under reduced motion. Headings never animate.
- Icons: the SPS family only (strokes, a soft tint, the logo's softened hexagon as frame).

## 6. Words (French first)

- Write to one reader: "vous". Short sentences, concrete nouns (facture, site, tonne), verbs that do.
- Say what the client gets, not what we are: "Vos émissions, site par site" rather than "Une
  expertise reconnue".
- Never: "révolutionnaire", "solution innovante", "en quelques clics", exclamation marks, emoji.

## 7. Applying it

| Product | Status | Where |
| --- | --- | --- |
| Website | applied in v13 (this branch) | `src/app/styles/direction.css`, `offers.css`, `plates.css` |
| Platform | next | its `frame.css` / `components.js` keep their structure; surfaces, type, offers wording and empty states follow §1–6 |
| E-mails | next | invitation, reminders, bilan submitted / validated: one column, the logo, one action |
| Documents | next | report cover and pages, proposal, attestation: same type, same colours, sources and limits stated |
