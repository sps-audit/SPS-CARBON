import { cabinetContact } from "./cabinet";

export const company = {
  name: "SAFEPERFORM SOLUTIONS SARL AU",
  brand: "SPS-CARBON",
  email: cabinetContact.email,
  // No address: the site never says where the cabinet is, not even in the legal pages (the user, 20 Dec 2026).
  activity: "Cabinet d’audit, de conseil et de formation en management QHSE et RSE",
  // Identifiers transcribed from the user-supplied company card. Bank details intentionally not included.
  rc: "21613",
  ice: "003437342000008",
  fiscal: "60212218",
  // Where the forms send (7 Dec 2026): the platform's database (Supabase
  // project sps-carbon, Paris), read in the SafePerform console, « Demandes du
  // site » (lib/deliver.ts). The key is the publishable one, public by design:
  // it can only call site_request_submit. Empty: the forms prepare an e-mail
  // draft for the visitor's own mail app instead. When sending fails, the
  // message stays on the page to retry, with the firm's phone: requests reach
  // the team through the console only (the user, 7 Dec 2026).
  requests: {
    url: "https://ikjsucqodjknphjhsbuz.supabase.co",
    key: "sb_publishable_iuxn6H9zf9qximhrAcAlnQ_2pcC2J0W",
  },
  // Optional booking page (Cal.com, Calendly, Google Agenda…). Empty: hidden.
  bookingUrl: "",
  // Address of the client application (1 Dec 2026). The platform has its own
  // origin, espace.carbone.safe-perform.com (Vercel project sps-carbon-app), so
  // the site's scripts never share the browser storage that holds a session;
  // carbone.safe-perform.com/espace redirects there (vercel.json): one link.
  // « Espace client » opens the platform's own sign-in directly, for clients and
  // for people holding an invitation code: no account or demo request there (the
  // user, 22 Dec 2026). The site's old /connexion redirects to it, /inscription
  // to /contact (vercel.json).
  appUrl: "https://espace.carbone.safe-perform.com/#/connexion",
};
