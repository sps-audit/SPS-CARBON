import type { OfferId } from "@/lib/home";

/* The offer whose demo is asked for in the three columns reaches the form lower on the page. */
let picked: OfferId | "" = "";
const readers = new Set<(offer: OfferId | "") => void>();

export function pickOffer(offer: OfferId) {
  picked = offer;
  readers.forEach((read) => read(offer));
}

export function onOffer(read: (offer: OfferId | "") => void) {
  readers.add(read);
  if (picked) read(picked);
  return () => {
    readers.delete(read);
  };
}
