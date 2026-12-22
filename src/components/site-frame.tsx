"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AuthShell } from "./auth/auth-shell";
import { Footer } from "./site/footer";
import { Header } from "./site/header";
import { notePage } from "@/lib/deliver";
import { countVisit } from "@/lib/visits";

// Sign-in and account pages bring their own focused frame (components/auth).
const focused = new Set(["/connexion", "/inscription"]);

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => notePage(pathname), [pathname]);
  useEffect(() => countVisit(pathname), [pathname]);
  const skip = (
    <a className="skip-link" href="#main">
      Aller au contenu
    </a>
  );
  if (focused.has(pathname.replace(/\/$/, "") || "/")) {
    return (
      <>
        {skip}
        <AuthShell>{children}</AuthShell>
      </>
    );
  }
  return (
    <>
      {skip}
      <Header />
      {children}
      <Footer />
    </>
  );
}
