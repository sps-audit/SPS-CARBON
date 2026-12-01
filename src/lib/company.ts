export const company = {
  name: "SAFEPERFORM SOLUTIONS SARL AU",
  brand: "SPS-CARBON",
  email: "contact@sps-carbon.ma",
  address: "Lotissement BREIJA, lot 11, Bureau 6, étage 2, 24000 El Jadida, Maroc",
  activity: "Cabinet d’audit, de conseil et de formation en management QHSE et RSE",
  // Identifiers transcribed from the user-supplied company card. Bank details intentionally not included.
  rc: "21613",
  ice: "003437542000008",
  fiscal: "60212218",
  // Contact form delivery. Empty: the form prepares an e-mail draft for the
  // visitor's own mail app. Filled with a Web3Forms access key (public by
  // design, created at web3forms.com with the address that receives the
  // requests): the form sends the request directly.
  formKey: "",
  formService: "Web3Forms",
  // Optional booking page (Cal.com, Calendly, Google Agenda…). Empty: hidden.
  bookingUrl: "",
  // Address of the client application (1 Dec 2026). The platform has its own
  // origin, espace.carbone.safe-perform.com (Vercel project sps-carbon-app), so
  // the site's scripts never share the browser storage that holds a session;
  // carbone.safe-perform.com/espace redirects there (vercel.json): one link.
  // Empty: the sign-in page explains that client spaces open by invitation.
  appUrl: "https://espace.carbone.safe-perform.com/#/connexion",
};
