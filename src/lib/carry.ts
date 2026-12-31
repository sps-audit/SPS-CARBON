/*
 * Who wrote the demo request, handed to the subscription page when it opens
 * after the film: nobody writes the same four lines twice. The page's memory
 * only, nothing is written in the browser: a reload forgets it.
 */
export type Carried = { name: string; email: string; company: string; phone: string };

let kept: Carried | null = null;

export function carry(who: Carried) {
  kept = who;
}

export function carried() {
  return kept;
}
