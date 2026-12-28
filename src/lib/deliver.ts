import { company } from "./company";
import { visitSaid } from "./visits";

/*
 * Sends a request from the site's forms (demo, subscription) to the
 * platform's database: site_request_submit (platform migration 0010) stores it
 * for the SafePerform console, « Demandes du site ». Only the publishable key
 * travels, and that function is all it can reach. Returns false when sending
 * is off or fails: the caller keeps the message on the page to send again
 * (an e-mail draft only when sending is off).
 */
export const canSend = Boolean(company.requests.url && company.requests.key);

export type SiteRequest = {
  /** The kinds the database accepts: a demo is a « cadrage », a subscription an « espace » with its « Offre » in the details. */
  kind: "cadrage" | "espace";
  subject: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message?: string;
  /** A few named answers (« Sites concernés », « Échéance »…), shown as they are. */
  details?: Record<string, string>;
};

// The site page seen just before the one that sends, kept in memory for the
// visit only (SiteFrame notes each page): it tells the team what led there.
let here = "";
let before = "";
export function notePage(path: string) {
  if (path === here) return;
  if (here) before = here;
  else {
    try {
      const referrer = new URL(document.referrer);
      if (referrer.origin === window.location.origin) before = referrer.pathname;
    } catch {
      /* arrived from outside or typed the address */
    }
  }
  here = path;
}

export async function deliver(request: SiteRequest, robot = false): Promise<boolean> {
  if (!canSend) return false;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 15000);
  const page = window.location.pathname;
  const sujet = new URLSearchParams(window.location.search).get("sujet");
  try {
    const response = await fetch(`${company.requests.url}/rest/v1/rpc/site_request_submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", apikey: company.requests.key },
      credentials: "omit",
      signal: controller.signal,
      body: JSON.stringify({
        p_request: {
          ...request,
          page: sujet ? `${page}?sujet=${encodeURIComponent(sujet)}` : page,
          from: before === page ? "" : before,
          // Where the visit came from and its first page, for the day's totals only: counted, never kept with the request.
          visit: visitSaid(),
          trap: robot,
        },
      }),
    });
    const result = (await response.json().catch(() => null)) as { ok?: boolean } | null;
    return response.ok && result?.ok === true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}

/** A mailto: link carrying the same request, for the visitor's own mail app. */
export function mailDraft(subject: string, body: string) {
  return `mailto:${company.email}?subject=${encodeURIComponent(`[SPS-CARBON] ${subject}`)}&body=${encodeURIComponent(body)}`;
}
