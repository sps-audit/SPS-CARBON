<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# SPS-CARBON website: engineering rules

Read this before changing any code. The site is a static export (`output: "export"`)
hosted on Vercel: no server code, no secrets, no runtime API of our own.

## Check before every commit

- `npm run typecheck` must pass. Also keep the stricter pass clean:
  `npx tsc --noEmit --noUnusedLocals --noUnusedParameters --noImplicitReturns --noFallthroughCasesInSwitch`.
- `npm run build` (or `verifier-build.cmd`) must end with `BUILD_EXIT=0`, then `npm start`
  and open the pages you changed, on desktop and phone widths, light and dark: the
  browser console stays empty.

## Structure

- Pages in `src/app`, components in `src/components`, content and data in `src/lib`
  (home texts in `home.ts`, legal texts in `legal.ts`, company facts in `company.ts`).
  Content changes go to `src/lib`, not into components.
- The site never says how SPS-CARBON calculates (the direction, 27 Dec 2026): no calculation
  method, no emission factor or coefficient (name, value or source), no formula, nowhere a
  visitor or a search engine reads (pages, descriptions, drawings, share cards). It says what
  the client receives and that an audit firm answers for the figure. The standards a report
  follows and the Scopes an offer counts may be named, as what the client receives.
- After a demo request the film `public/video/` opens (`components/site/demo-film.tsx`), then /souscrire with the visitor's
  name, company, e-mail and phone (`lib/carry.ts`, the page's memory only). Its music asks for the credit line under it: keep it.
- Styles are split by layer in `src/app/styles/*.css` with CSS cascade layers and the
  brand tokens. No new colour, radius or font outside the tokens.
- Colour (31 Dec 2026, the user): the seven `--cat-*` hues are the platform's own; change them on both sides. A hue always
  stands for the same thing: Go lagon, Plus iris, Max framboise; Collecter océan, Calculer iris, Analyser et agir safran,
  Restituer émeraude; Scopes 1, 2, 3 océan, émeraude, safran. An element says what it is (`data-offer`, `data-stage`,
  `data-scope`) and uses `--hue`, `--hue-soft`, `--hue-text`, `--hue-line`.
  Yes: offer cards and choices, steps, the drawn register, what follows a subscription. Never: running text, titles, main buttons,
  photographs, wide bands, footer, sign-in, legal pages. Never colour alone, four hues at most on a screen, plain safran only on white.
- Scroll effects read from the one shared reader (`src/components/scroll-store.ts`);
  never add another scroll listener that forces layout.

## Effects, motion and performance

- Every `useEffect` that adds a listener, observer, timer or animation frame returns a
  cleanup that removes it. Scroll and touch listeners are `{ passive: true }`.
- Animations stop when off screen or when the tab is hidden, and respect
  `prefers-reduced-motion`. No continuous `requestAnimationFrame` loop without a stop.
- Images: AVIF/WebP with explicit width and height; nothing heavier than needed above the fold.

## Browsers

- Supported: Chrome/Edge 111+, Safari 16.4+, Firefox 113+, desktop and mobile.
  `backdrop-filter` always with its `-webkit-` twin; newer APIs (view transitions,
  clipboard) only behind a feature check with a working fallback.

## Security

- `vercel.json` sends the Content-Security-Policy and security headers. A new external
  service (form delivery, booking, analytics) must be added to `connect-src` /
  `form-action` there, and to the legal pages.
- No secret in the code: only public keys (`NEXT_PUBLIC_*`) may reach the browser.
- The two request forms, demo (home, /contact) and subscription (/souscrire, answered by a quote), send to the platform's database through
  `lib/deliver.ts` → `site_request_submit` (platform migration 0010), with the
  publishable key only (`company.requests`); the team reads them in the console,
  « Demandes du site ». `connect-src` carries that Supabase project URL. If sending
  fails, the visitor keeps an e-mail draft: never lose a request.
- Visits are counted by `lib/visits.ts` → `site_visit` (platform migration 0029, read in the console, « Visites du site »): the page,
  the site that led here, no cookie, nothing kept in the browser, only on the public address. `lib/legal.ts` (Confidentialité,
  Cookies) describes it: change them together. The migration goes live before the site, or every page logs an error.

## Git

- Commits under the `sps-audit` account, message in French, one logical change per commit.
- Pushing `main` deploys to Vercel: build locally first.
