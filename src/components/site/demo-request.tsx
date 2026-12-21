"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { cabinetContact } from "@/lib/cabinet";
import { canSend, deliver } from "@/lib/deliver";
import { offers, type OfferId } from "@/lib/home";
import { onOffer } from "./choice";

const next = [
  { title: "Vous nous écrivez", text: "Quelques lignes suffisent : votre activité, vos sites, votre échéance." },
  { title: "Nous en parlons", text: "Un consultant SafePerform vous rappelle et précise le périmètre avec vous." },
  { title: "Vous recevez une proposition", text: "L’offre, le calendrier et le prix, avant tout engagement." },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
type Field = "name" | "email" | "company" | "phone" | "message";
const blank: Record<Field, string> = { name: "", email: "", company: "", phone: "", message: "" };

/** The end of the page: the request, over a hill of cedars. The same block is the whole of /contact. */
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
  const Title = first ? "h1" : "h2";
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

  function write(field: Field, value: string) {
    setFields((now) => ({ ...now, [field]: value }));
    if (wrong[field]) setWrong((now) => ({ ...now, [field]: undefined }));
  }

  async function send(event: FormEvent) {
    event.preventDefault();
    if (state === "sending") return;
    const email = fields.email.trim();
    const missing: Partial<Record<Field, string>> = {};
    if (!fields.name.trim()) missing.name = "Indiquez votre nom.";
    if (!email) missing.email = "Indiquez votre e-mail, pour vous répondre.";
    else if (!emailPattern.test(email)) missing.email = "Cette adresse semble incomplète.";
    if (!fields.message.trim()) missing.message = "Dites-nous votre besoin en quelques mots.";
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
        message: fields.message.trim(),
        details: { Offre: chosen ?? "À définir ensemble" },
      },
      trap.current?.checked ?? false,
    );
    setState(sent ? "sent" : "writing");
    if (!sent) {
      setNotice(
        `L’envoi n’a pas abouti. Votre message est conservé ci-dessus : ${canSend ? "vous pouvez réessayer plus tard, ou nous appeler au " : "appelez-nous au "}${cabinetContact.phone}.`,
      );
    }
  }

  const input = (field: Field, label: string, rest: { type?: string; autoComplete: string; max: number; optional?: boolean; inputMode?: "email" | "tel" }) => (
    <div className="ask-field" data-wrong={Boolean(wrong[field])}>
      <label htmlFor={`ask-${field}`}>
        {label}
        {rest.optional && <small>facultatif</small>}
      </label>
      <input
        id={`ask-${field}`}
        name={field}
        type={rest.type ?? "text"}
        inputMode={rest.inputMode}
        autoComplete={rest.autoComplete}
        maxLength={rest.max}
        required={!rest.optional}
        value={fields[field]}
        onChange={(event) => write(field, event.target.value)}
        aria-invalid={wrong[field] ? true : undefined}
        aria-describedby={wrong[field] ? `ask-${field}-wrong` : undefined}
      />
      {wrong[field] && <p id={`ask-${field}-wrong`}>{wrong[field]}</p>}
    </div>
  );

  return (
    <section className="end" id="demo" aria-labelledby="end-title">
      <picture className="end-photo">
        <source type="image/avif" srcSet="/images/nature/prairie-riviere-1500.avif 1500w, /images/nature/prairie-riviere-2800.avif 2800w" sizes="(max-width: 900px) 150vw, 100vw" />
        <img
          src="/images/nature/prairie-riviere-1500.webp"
          srcSet="/images/nature/prairie-riviere-1500.webp 1500w, /images/nature/prairie-riviere-2800.webp 2800w"
          sizes="(max-width: 900px) 150vw, 100vw"
          width={2800}
          height={1575}
          alt=""
          loading={first ? "eager" : "lazy"}
          decoding="async"
        />
      </picture>
      <div className="end-body">
        <div className="end-text">
          <Title className="headline" id="end-title">
            Demander une démo
          </Title>
          <ol>
            {next.map((item) => (
              <li key={item.title}>
                <b>{item.title}</b>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
          <p className="end-direct">
            Vous préférez parler tout de suite ?{" "}
            <a href={cabinetContact.phoneHref}>{cabinetContact.phone}</a>
          </p>
        </div>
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
                setFields({ ...blank, name: fields.name, email: fields.email, company: fields.company, phone: fields.phone });
                setState("writing");
              }}
            >
              Écrire une autre demande
            </button>
          </div>
        ) : (
          <form className="ask" ref={form} method="post" onSubmit={send} noValidate>
            <fieldset className="ask-offer">
              <legend>Offre envisagée</legend>
              {[{ id: "" as const, name: "À voir ensemble" }, ...offers].map((item) => (
                <label key={item.id || "open"}>
                  <input type="radio" name="offer" value={item.id} checked={offer === item.id} onChange={() => setOffer(item.id)} />
                  <span>{item.name}</span>
                </label>
              ))}
            </fieldset>
            <div className="ask-pair">
              {input("name", "Votre nom", { autoComplete: "name", max: 120 })}
              {input("company", "Votre entreprise", { autoComplete: "organization", max: 180, optional: true })}
            </div>
            <div className="ask-pair">
              {input("email", "Votre e-mail", { type: "email", inputMode: "email", autoComplete: "email", max: 180 })}
              {input("phone", "Votre téléphone", { type: "tel", inputMode: "tel", autoComplete: "tel", max: 40, optional: true })}
            </div>
            <div className="ask-field" data-wrong={Boolean(wrong.message)}>
              <label htmlFor="ask-message">Votre besoin</label>
              <textarea
                id="ask-message"
                name="message"
                rows={4}
                maxLength={4000}
                required
                value={fields.message}
                onChange={(event) => write("message", event.target.value)}
                aria-invalid={wrong.message ? true : undefined}
                aria-describedby={wrong.message ? "ask-message-wrong" : undefined}
              />
              {wrong.message && <p id="ask-message-wrong">{wrong.message}</p>}
            </div>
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
      </div>
    </section>
  );
}
