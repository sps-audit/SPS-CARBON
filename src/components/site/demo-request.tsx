"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { canSend, deliver } from "@/lib/deliver";
import { offers, type OfferId } from "@/lib/home";
import { onOffer } from "./choice";
import { AskField, AskInput, emailPattern, fieldProps, notSent, RequestFrame } from "./request";

const steps = [
  { title: "Vous laissez vos coordonnées", text: "Un nom et un e-mail suffisent." },
  { title: "Nous vous contactons", text: "Un consultant SafePerform convient d’un moment avec vous." },
  { title: "Vous voyez la plateforme", text: "Il vous la montre, répond à vos questions et compare les trois offres avec vous." },
];

type Field = "name" | "email" | "company" | "phone" | "message";
const blank: Record<Field, string> = { name: "", email: "", company: "", phone: "", message: "" };

/** The end of the home page, and the whole of /contact: a demo, to know more before choosing. Subscribing has its own page. */
export function DemoRequest({ first = false }: { first?: boolean }) {
  const [fields, setFields] = useState(blank);
  const [offer, setOffer] = useState<OfferId | "">("");
  const [wrong, setWrong] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState("");
  const [state, setState] = useState<"writing" | "sending" | "sent">("writing");
  // Sending waits for the script: before it, Enter would send the form natively.
  const [ready, setReady] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const Done = first ? "h2" : "h3";

  useEffect(() => {
    setReady(true);
    const asked = new URLSearchParams(window.location.search).get("offre");
    const known = offers.find((item) => item.id === asked);
    if (known) setOffer(known.id);
    return onOffer(setOffer);
  }, []);

  useEffect(() => {
    if (state === "sent") done.current?.focus();
  }, [state]);

  const write = (field: Field) => (value: string) => {
    setFields((now) => ({ ...now, [field]: value }));
    if (wrong[field]) setWrong((now) => ({ ...now, [field]: undefined }));
  };

  async function send(event: FormEvent) {
    event.preventDefault();
    if (state === "sending") return;
    const email = fields.email.trim();
    const missing: Partial<Record<Field, string>> = {};
    if (!fields.name.trim()) missing.name = "Indiquez votre nom.";
    if (!email) missing.email = "Indiquez votre e-mail, pour vous répondre.";
    else if (!emailPattern.test(email)) missing.email = "Cette adresse semble incomplète.";
    setWrong(missing);
    const [firstWrong] = Object.keys(missing);
    if (firstWrong) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${firstWrong}"]`)?.focus());
      return;
    }
    setState("sending");
    setNotice("");
    const chosen = offers.find((item) => item.id === offer)?.name;
    const sent = await deliver(
      {
        kind: "cadrage",
        subject: chosen ? `Demande de démo, offre ${chosen}` : "Demande de démo",
        name: fields.name.trim(),
        email,
        company: fields.company.trim(),
        phone: fields.phone.trim(),
        // The database wants a message with this kind of request; the visitor may leave none.
        message: fields.message.trim() || "Aucun message laissé avec cette demande de démo.",
        details: { Offre: chosen ?? "À définir ensemble" },
      },
      trap.current?.checked ?? false,
    );
    setState(sent ? "sent" : "writing");
    if (!sent) setNotice(notSent(canSend));
  }

  return (
    <RequestFrame
      id="demo"
      title="Demander une démo"
      first={first}
      steps={steps}
      aside={
        <>
          Vous avez déjà choisi votre offre ? <Link href="/souscrire">Souscrire</Link>
        </>
      }
    >
      {state === "sent" ? (
        <div className="ask is-sent" role="status">
          <Done className="headline" ref={done} tabIndex={-1}>
            Votre demande est arrivée
          </Done>
          <p>Merci, {fields.name.trim()}. Un consultant SafePerform vous répond à l’adresse {fields.email.trim()}.</p>
          <button
            type="button"
            className="quiet"
            onClick={() => {
              setFields({ ...fields, message: "" });
              setState("writing");
            }}
          >
            Écrire une autre demande
          </button>
        </div>
      ) : (
        <form className="ask" ref={form} method="post" onSubmit={send} noValidate>
          <fieldset className="ask-offer">
            <legend>Offre qui vous intéresse</legend>
            {[{ id: "" as const, name: "À voir ensemble" }, ...offers].map((item) => (
              <label key={item.id || "open"}>
                <input type="radio" name="offer" value={item.id} checked={offer === item.id} onChange={() => setOffer(item.id)} />
                <span>{item.name}</span>
              </label>
            ))}
          </fieldset>
          <div className="ask-pair">
            <AskInput name="name" label="Votre nom" autoComplete="name" max={120} value={fields.name} onWrite={write("name")} wrong={wrong.name} />
            <AskInput name="company" label="Votre entreprise" autoComplete="organization" max={180} optional value={fields.company} onWrite={write("company")} />
          </div>
          <div className="ask-pair">
            <AskInput name="email" label="Votre e-mail" type="email" inputMode="email" autoComplete="email" max={180} value={fields.email} onWrite={write("email")} wrong={wrong.email} />
            <AskInput name="phone" label="Votre téléphone" type="tel" inputMode="tel" autoComplete="tel" max={40} optional value={fields.phone} onWrite={write("phone")} />
          </div>
          <AskField name="message" label="Votre message" hint="facultatif">
            <textarea {...fieldProps("message")} rows={3} maxLength={4000} value={fields.message} onChange={(event) => write("message")(event.target.value)} />
          </AskField>
          <label className="ask-trap" aria-hidden="true">
            <input ref={trap} type="checkbox" name="website" tabIndex={-1} autoComplete="off" />
            Ne pas cocher
          </label>
          <button type="submit" className="action" disabled={!ready || state === "sending"}>
            {state === "sending" ? "Envoi en cours" : "Demander une démo"}
          </button>
          <p className="ask-notice" role="alert">
            {notice}
          </p>
        </form>
      )}
    </RequestFrame>
  );
}
