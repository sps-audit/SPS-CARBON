"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { cabinetContact } from "@/lib/cabinet";
import { carry } from "@/lib/carry";
import { canSend, deliver } from "@/lib/deliver";
import { offers, request, wayIds, type OfferId, type WayId } from "@/lib/home";
import { onOffer } from "./choice";
import { DemoFilm } from "./demo-film";
import { AskField, AskInput, emailPattern, EndPhoto, fieldProps, notSent, phoneWrong } from "./request";

type Field = "name" | "email" | "company" | "phone" | "message";
const blank: Record<Field, string> = { name: "", email: "", company: "", phone: "", message: "" };

/**
 * The end of the home page, and the whole of /contact: one sheet with two positions. « Je veux voir d’abord » asks for a
 * demo here; « J’ai choisi mon offre » takes the offer to the subscription page. The route beside the switch says what
 * happens next, and the offer chosen is the same one in both positions. The meadow closes the page under the sheet.
 * A demo request that has arrived opens the film (demo-film.tsx), which leads to the subscription page.
 */
export function DemoRequest({ first = false }: { first?: boolean }) {
  const [way, setWay] = useState<WayId>("demo");
  // The sheet holds still until the visitor acts: nothing plays on arrival.
  const [moved, setMoved] = useState(false);
  const [fields, setFields] = useState(blank);
  const [offer, setOffer] = useState<OfferId | "">("");
  const [wrong, setWrong] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState("");
  const [state, setState] = useState<"writing" | "sending" | "sent">("writing");
  // The film opens by itself once per visit; the confirmation offers it again.
  const [film, setFilm] = useState<"new" | "open" | "seen">("new");
  // Sending waits for the script: before it, Enter would send the form natively.
  const [ready, setReady] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const pick = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const Title = first ? "h1" : "h2";
  const Head = first ? "h2" : "h3";
  const sent = state === "sent";
  const chosen = offers.find((item) => item.id === offer);
  const subscribe = chosen ? `/souscrire?offre=${chosen.id}` : "/souscrire";

  useEffect(() => {
    setReady(true);
    const asked = new URLSearchParams(window.location.search).get("offre");
    const known = offers.find((item) => item.id === asked);
    if (known) setOffer(known.id);
    // « Demander une démo » under an offer, higher on the page, brings the sheet back to the demo.
    return onOffer((picked) => {
      setOffer(picked);
      setWay("demo");
    });
  }, []);

  useEffect(() => {
    if (state === "sent" && film !== "open") head.current?.focus();
  }, [state, film]);

  const turn = (next: WayId) => {
    setWay(next);
    setMoved(true);
  };

  const write = (field: Field) => (value: string) => {
    setFields((now) => ({ ...now, [field]: value }));
    if (wrong[field]) setWrong((now) => ({ ...now, [field]: undefined }));
  };

  async function send(event: FormEvent) {
    event.preventDefault();
    if (state === "sending") return;
    const email = fields.email.trim();
    // Every field is required. They are checked in the order of the page: the first one wrong takes the cursor.
    const missing: Partial<Record<Field, string>> = {};
    if (!fields.name.trim()) missing.name = "Indiquez votre nom.";
    if (!fields.company.trim()) missing.company = "Indiquez votre entreprise.";
    if (!email) missing.email = "Indiquez votre e-mail, pour vous répondre.";
    else if (!emailPattern.test(email)) missing.email = "Cette adresse semble incomplète.";
    const phone = phoneWrong(fields.phone);
    if (phone) missing.phone = phone;
    if (!fields.message.trim()) missing.message = "Écrivez votre message, une phrase suffit.";
    setWrong(missing);
    const [firstWrong] = Object.keys(missing);
    if (firstWrong) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${firstWrong}"]`)?.focus());
      return;
    }
    setState("sending");
    setNotice("");
    const delivered = await deliver(
      {
        kind: "cadrage",
        subject: chosen ? `Demande de démo, offre ${chosen.name}` : "Demande de démo",
        name: fields.name.trim(),
        email,
        company: fields.company.trim(),
        phone: fields.phone.trim(),
        message: fields.message.trim(),
        details: { Offre: chosen?.name ?? "À définir ensemble" },
      },
      trap.current?.checked ?? false,
    );
    setState(delivered ? "sent" : "writing");
    if (delivered) {
      setMoved(true);
      carry({ name: fields.name.trim(), email, company: fields.company.trim(), phone: fields.phone.trim() });
      setFilm((now) => (now === "new" ? "open" : now));
    } else setNotice(notSent(canSend));
  }

  return (
    <section className="end" id="demo" aria-labelledby="fork-title">
      <EndPhoto first={first} />
      <div className="fork-in">
        <header className="fork-head">
          <Title className="headline" id="fork-title">
            {request.title}
          </Title>
          <p>{request.lead}</p>
        </header>
        <div className="fork-sheet" data-way={way} data-offer={offer || undefined} data-moved={moved} data-sent={sent}>
          <div className="fork-pick">
            <p id="fork-pick">Votre situation</p>
            <div className="fork-switch" role="radiogroup" aria-labelledby="fork-pick" ref={pick}>
              <span className="fork-thumb" aria-hidden="true" />
              {wayIds.map((id) => (
                <label key={id}>
                  <input type="radio" name="way" value={id} checked={way === id} onChange={() => turn(id)} />
                  <span>
                    <b>{request.ways[id].situation}</b>
                    <small>{request.ways[id].name}</small>
                  </span>
                </label>
              ))}
            </div>
          </div>
          {/* One track leaves each position; both join the route below. */}
          <div className="fork-points" aria-hidden="true">
            {wayIds.map((id) => (
              <i key={id} data-way={id}>
                <b />
              </i>
            ))}
          </div>
          <div className="fork-route">
            <p id="fork-next">Ce qui se passe ensuite</p>
            <div className="fork-stops">
              {wayIds.map((id) => (
                <ol key={id} data-way={id} aria-labelledby="fork-next" aria-hidden={way !== id}>
                  {request.ways[id].steps.map((step, index) => (
                    <li key={step.title}>
                      <strong>{step.title}</strong>
                      <span>{step.text}</span>
                      {id === "demo" && index === 0 && sent && <em>Prochaine étape</em>}
                    </li>
                  ))}
                </ol>
              ))}
            </div>
          </div>
          <div className="fork-stage">
            <Head className="headline" ref={head} tabIndex={-1}>
              {way === "demo" && sent ? "Votre demande est arrivée" : request.ways[way].name}
            </Head>
            {way === "souscrire" ? (
              <div className="fork-panel" key="souscrire">
                <p className="fork-intro">{request.ways.souscrire.intro}</p>
                <fieldset className="fork-keys">
                  <legend>Votre offre</legend>
                  <div>
                    {offers.map((item) => (
                      <label key={item.id} data-offer={item.id}>
                        <input type="radio" name="plan" value={item.id} checked={offer === item.id} onChange={() => setOffer(item.id)} />
                        <span>
                          <b className="headline">{item.name}</b>
                          <span>{item.line}</span>
                          <i aria-hidden="true" />
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="fork-act">
                  <Link className="action" href={subscribe}>
                    {chosen ? chosen.call : "Souscrire"}
                  </Link>
                </div>
                <p className="fork-back">
                  Vous hésitez encore&nbsp;?{" "}
                  <button
                    type="button"
                    className="quiet"
                    onClick={() => {
                      turn("demo");
                      pick.current?.querySelector<HTMLInputElement>('input[value="demo"]')?.focus();
                    }}
                  >
                    Voir d’abord la plateforme
                  </button>
                </p>
              </div>
            ) : sent ? (
              <div className="fork-panel" key="sent" role="status">
                <p className="fork-intro">
                  Merci, {fields.name.trim()}. Un consultant SafePerform vous répond à l’adresse {fields.email.trim()}.
                </p>
                <div className="fork-act">
                  <Link className="action" href={subscribe}>
                    {chosen ? chosen.call : "Souscrire"}
                  </Link>
                  <button type="button" className="quiet" onClick={() => setFilm("open")}>
                    Revoir la vidéo
                  </button>
                </div>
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
              <form className="fork-panel" key="demo" ref={form} method="post" onSubmit={send} noValidate>
                <p className="fork-intro">{request.ways.demo.intro}</p>
                <fieldset className="ask-offer">
                  <legend>Offre qui vous intéresse</legend>
                  {[{ id: "" as const, name: "À voir ensemble" }, ...offers].map((item) => (
                    <label key={item.id || "open"} data-offer={item.id || undefined}>
                      <input type="radio" name="offer" value={item.id} checked={offer === item.id} onChange={() => setOffer(item.id)} />
                      <span>{item.name}</span>
                    </label>
                  ))}
                </fieldset>
                <div className="ask-pair">
                  <AskInput name="name" label="Votre nom" autoComplete="name" max={120} value={fields.name} onWrite={write("name")} wrong={wrong.name} />
                  <AskInput name="company" label="Votre entreprise" autoComplete="organization" max={180} value={fields.company} onWrite={write("company")} wrong={wrong.company} />
                </div>
                <div className="ask-pair">
                  <AskInput name="email" label="Votre e-mail" type="email" inputMode="email" autoComplete="email" max={180} value={fields.email} onWrite={write("email")} wrong={wrong.email} />
                  <AskInput name="phone" label="Votre téléphone" type="tel" inputMode="tel" autoComplete="tel" max={40} value={fields.phone} onWrite={write("phone")} wrong={wrong.phone} />
                </div>
                <AskField name="message" label="Votre message" wrong={wrong.message}>
                  <textarea {...fieldProps("message", wrong.message)} required rows={3} maxLength={4000} value={fields.message} onChange={(event) => write("message")(event.target.value)} />
                </AskField>
                <label className="ask-trap" aria-hidden="true">
                  <input ref={trap} type="checkbox" name="website" tabIndex={-1} autoComplete="off" />
                  Ne pas cocher
                </label>
                <div className="fork-act">
                  <button type="submit" className="action" disabled={!ready || state === "sending"}>
                    {state === "sending" ? "Envoi en cours" : "Demander une démo"}
                  </button>
                </div>
                <p className="ask-notice" role="alert">
                  {notice}
                </p>
              </form>
            )}
          </div>
          <div className="fork-call">
            <p>Vous préférez parler tout de suite&nbsp;?</p>
            <a className="quiet" href={cabinetContact.phoneHref}>
              {cabinetContact.phone}
            </a>
          </div>
        </div>
      </div>
      {state !== "writing" && (
        <DemoFilm open={film === "open"} to={subscribe} onClose={() => setFilm("seen")}>
          <p>
            Merci, {fields.name.trim()}. Un consultant SafePerform vous répond à l’adresse {fields.email.trim()}.
          </p>
        </DemoFilm>
      )}
    </section>
  );
}
