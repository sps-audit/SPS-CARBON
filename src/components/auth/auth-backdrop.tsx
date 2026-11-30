"use client";

import { useEffect, useState } from "react";

// Whether the sign-in frame was already shown in this visit: moving between
// the sign-in and account pages then cross-fades the card instead of
// replaying its first arrival.
let shown = false;

/*
 * The calm page behind the sign-in and account forms (v13, the one SPS
 * style): the site's own paper, no photograph. It only carries `is-instant`
 * so the card knows it is switching, not arriving (auth.css).
 */
export function AuthBackdrop() {
  const [instant] = useState(() => shown);
  useEffect(() => {
    shown = true;
  }, []);
  return <div className={`auth-backdrop ${instant ? "is-instant" : ""}`} aria-hidden="true" />;
}
