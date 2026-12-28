import { company } from "./company";
import { siteOrigin } from "./share";

/*
 * Counts the visits of the public site for the SafePerform console, « Visites
 * du site » (site_visit, platform migration 0029): the page, the site that led
 * here, nothing about the person. No cookie, nothing kept in the browser. The
 * legal pages describe it (legal.ts): change them together, and with what a
 * request says of its visit (visitSaid, below). Only the public
 * address counts, never a preview or a local copy. A visit that cannot be
 * counted is lost in silence: the page never waits for it.
 */
const BEAT = 120_000; // « still here », every two minutes while the page is on screen
const BEATS = 15; // half an hour on one page: beyond it, the page was left open

function counts() {
  if (!company.requests.url || !company.requests.key || window.location.origin !== siteOrigin) return false;
  // Asked not to be followed: not counted. Neither is a driven browser.
  const asked = navigator as Navigator & { globalPrivacyControl?: boolean };
  return !(navigator.doNotTrack === "1" || asked.globalPrivacyControl || navigator.webdriver);
}

function send(visit: { page: string; from?: string; beat?: true }) {
  fetch(`${company.requests.url}/rest/v1/rpc/site_visit`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: company.requests.key },
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
    body: JSON.stringify({ p_visit: visit }),
  }).catch(() => {});
}

/** The site that led here, its name only: never the address of the page read there. */
function source() {
  try {
    const { hostname } = new URL(document.referrer);
    return hostname === window.location.hostname ? "" : hostname;
  } catch {
    return ""; // address typed, or a site that does not say
  }
}

let arrived = false;

/*
 * What a request may say of its visit (platform migration 0046): the site that
 * led here and the first page read, so that a request is counted under its
 * visit even when the connection changed its public address meanwhile. Both
 * are held in this page's memory and nowhere else: a tab closed or loaded
 * again forgets them, and the request then says only what is still known.
 */
type Said = { from?: string; entry?: string };
let said: Said | null = null;

function remember(page: string) {
  let from: string | undefined = "direct"; // address typed, a bookmark, or a site that does not say
  let inside = false; // came from a page of this site: the visit began before this page's memory
  try {
    const { hostname } = new URL(document.referrer);
    inside = hostname === window.location.hostname;
    from = inside ? undefined : hostname;
  } catch {
    /* no referrer */
  }
  // Loaded again, or reached through the browser's history: this page may not be the first one read.
  const [load] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  const first = !inside && (load?.type === "navigate" || load?.type === "prerender");
  said = { from, entry: first ? page : undefined };
}

/** What a request joins about its visit: nothing when the visit is not counted, or when this page no longer knows. */
export function visitSaid(): Said | undefined {
  if (!said || !counts()) return undefined;
  const { from, entry } = said;
  if (!from && !entry) return undefined;
  return { ...(from ? { from } : {}), ...(entry ? { entry } : {}) };
}

/** Counts a page and, while it stays on screen, says it is still being read. Returns what stops it. */
export function countVisit(page: string): () => void {
  if (!counts()) return () => {};
  let timer = 0;
  let beats = 0;
  const beat = () => {
    if (document.visibilityState !== "visible") return;
    beats += 1;
    send({ page, beat: true });
    if (beats >= BEATS) window.clearInterval(timer);
  };
  const start = () => {
    const from = arrived ? "" : source();
    if (!arrived) remember(page);
    arrived = true;
    send(from ? { page, from } : { page });
    timer = window.setInterval(beat, BEAT);
  };
  // A page the browser prepares in advance is not read yet.
  const prepared = (document as Document & { prerendering?: boolean }).prerendering;
  if (prepared) document.addEventListener("prerenderingchange", start, { once: true });
  else start();
  return () => {
    document.removeEventListener("prerenderingchange", start);
    window.clearInterval(timer);
  };
}
