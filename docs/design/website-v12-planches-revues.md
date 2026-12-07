# SPS-CARBON v12: the "planches" back, with the reviews applied (30 Nov 2026)

## Why

The user did not like v10/v11 ("Le dossier", branch `refonte-presentation`: running head, binder
tabs, cover with pen and stamp, signed-letter close). v12 goes back to the v9 design (`main`, the
"planches", see `website-v9-planches.md`) and applies to it what the direction (27 Nov) and the CEO
(28 Nov) asked for, plus the ideas of v10/v11 that do not depend on the dossier look.

## What comes from where

| Kept from v9 (the look the user wants) | Taken from the reviews and v10/v11 |
| --- | --- |
| Hero with the glass dashboard and its floating cards (goal slider) | Title set on the left, never centred (direction) |
| Plates: atmosphere image, bezel, registration marks, plate numbers | Real 4K screens of the platform on the plates instead of drawn fragments (CEO: "no real images") |
| Keycap showcase of the five modules | Each module shows its screen drawn as a ledger (`lib/screen-ledgers.ts`, 7 Dec 2026) |
| Offers as specimen cards on their plate, mission as phase cards | Fewer words in every lead; titles without a final stop |
| The close on the jade plate | Footer without link columns: two ruled lines of pages (direction) |
| The floating header bar and its gliding mark | No mega menu, no frosted glass: plain links on an opaque bar (direction) |
| Fade-ups of blocks | Headings are still: no word-by-word reveal (direction) |
| | Q./R. lists, all open, instead of the FAQ accordion (home and Offres) |
| | Headlines in Archivo, the brand kit's headline face; darker reading ink (CEO: "too pale") |
| | Demonstration: the real dashboard with four numbered marks and their legend (v10.2) |
| | Nothing free: no calculator, checker, diagnostic, checklist, Outils/Ressources/Normes (301 in `vercel.json`) |
| | Platform page: "Le bilan, écran par écran", six real screens; the import demo and the module tour are gone |

Left out on purpose (dossier only): running head, binder tabs, sommaire dialog, cover, pen and
stamp, "Fig." captions, signed-letter close, colophon.

## Light stays light (the user, 30 Nov 2026)

v11 put petrol on the hero, the page heads, the demonstration, the mission and the close. The user
asked for the opposite: in the light version, no large dark surface; dark only in small touches
(buttons, the numbered marks); the dark version is dark. So every section is on paper or tint in
the light version, the footer and page-end panels included, and the annotated dashboard follows
the theme (light capture in light, dark capture in dark; only the shown one is downloaded). The
"stronger" the CEO asked for comes from the darker ink, the bold Archivo titles and the real screens.

## v13 (30 Nov 2026, same day): clean panels and the offers rebuilt

The user asked for one style across site, platform, e-mails and documents, "like Shopify,
Cloudflare, Anthropic, OpenAI", and chose **clean panels**. The rules are in `sps-style.md`.

- Every photo plate became a calm panel (`--paper-2`, one hairline): modules, demonstration, page
  heads, mission, close, hero stage, sign-in pages, 404. Print marks, plate numbers, grain and the
  `ambiance` images are gone (`public/images/ambiance` deleted).
- Offers: one block for home and `/offres` (`plan-columns.tsx`): three equal columns, each with
  *Pour vous si*, *Vous recevez*, the next step; the complete formula is named and edged, not raised.
  `/offres` then says what every formula includes once, compares only what differs, lists the
  options, shows how a mission starts next to the four price drivers, the formula finder, Q./R.
- Fixed on the way: the "nothing free" commit had deleted `tools.css`, which also held the styles of
  the offers table and finder; they are rewritten in `offers.css`. About 1 900 lines of dead CSS
  (old relevé, sources map, audiences, comparison, specimen cards) are removed.

## v14 (1 Dec 2026): the ledger, and the drop-down menu back

- The user found the floating white cards with shadows "AI-looking and ugly" everywhere on the
  site (the review card, the ISO card, the map card, cards on photos) and asked for a new idea.
  The answer is the ledger (`ledger.css`): content on the page between hairlines, 2 px rules to
  open a block, tables with named columns, screens flat with one fine border. It is the
  platform's approved reading style, so both products now read alike.
- The mission is a table (step, what you bring, what you receive); the close is a ruled list.
- The drop-down menu of the top bar is back, as the user asked (its v9 code, without the removed
  pages). The direction had flagged it in its 27 Nov review; the user chose to keep it.

## v14.1 (1 Dec 2026): true-size review and fixes

Every page was checked in full-page screenshots at 1440 px (headless Chrome) and on a phone
(browser device mode), not on shrunken previews. Fixed:
- Deliverables (Solutions): the drawn documents overlapped; now a ledger of the four documents,
  each showing its real screen (report, emission factors, reduction plan, MACF).
- Page heads: the screen floated in empty padding with its label far above; now a tight caption
  under the screen. Contact's head no longer repeats the form's steps.
- Menu: the featured card showed meaningless dots; it shows a real screen (or the firm's logo).
  The current page is marked by CSS, so the highlight can no longer land on the wrong link.
- Rhythm: sections closer together, section titles a step smaller than page titles, text-only
  heads aligned on the content's left edge, the hero's empty grey panel removed.
- Demo marks moved off the platform's text; the gallery's old attestation capture (with the old
  green photo) replaced by the ISO report.

## Files

- `src/app/styles/direction.css`: the review's finish, its own layer, last.
- `src/components/screen-ledger.tsx`, `src/lib/screen-ledgers.ts`: the platform's screens drawn as ledgers.
  Since 7 Dec 2026 the site shows no fictitious data (the user): the 4K captures of the demonstration
  company, the annotated dashboard and the demonstration links are gone; `components/access-path.tsx`
  shows the way in by invitation instead.
- `src/app/fonts/Archivo-VF.woff2` (+ licence): Archivo, 82 KB, subset to French.
- Removed: `import-demo`, `feature-tour`, `audience-picker`, `hold-button`, `import.css`, the drawn
  module fragments and their styles, the accordion styles.
