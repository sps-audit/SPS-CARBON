"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { canSend, deliver } from "@/lib/deliver";
import { offers, type OfferId } from "@/lib/home";
import { AskField, AskInput, emailPattern, fieldProps, notSent, RequestFrame } from "./request";

const steps = [
  { title: "Vous décrivez votre entreprise", text: "L’offre choisie, votre activité, vos sites et votre ICE." },
  { title: "Vous recevez votre devis", text: "Nous l’établissons pour votre entreprise et vous l’envoyons par e-mail." },
  { title: "Nous ouvrons votre espace", text: "Une fois le devis accepté, votre invitation arrive par e-mail." },
];

const sectors = [
  "Industrie manufacturière",
  "Agroalimentaire",
  "BTP et matériaux",
  "Énergie et eau",
  "Transport et logistique",
  "Commerce et distribution",
  "Services",
  "Autre secteur",
];

type Field = "offer" | "company" | "ice" | "sector" | "activity" | "city" | "sites" | "users" | "name" | "role" | "email" | "phone" | "message" | "agreed";
const blank: Record<Exclude<Field, "offer" | "agreed">, string> = {
  company: "",
  ice: "",
  sector: "",
  activity: "",
  city: "",
  sites: "",
  users: "",
  name: "",
  role: "",
  email: "",
  phone: "",
  message: "",
};
type Written = keyof typeof blank;

const digits = (value: string) => value.replace(/\D/g, "");
const count = (n: number, one: string) => `${n} ${one}${n > 1 ? "s" : ""}`;

/** /souscrire: a company that has chosen. Its answers are what the quote needs; the team sends it back. Nothing is signed or paid here. */
export function SubscribeRequest() {
  const [fields, setFields] = useState(blank);
  const [offer, setOffer] = useState<OfferId | "">("");
  const [agreed, setAgreed] = useState(false);
  const [wrong, setWrong] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState("");
  const [state, setState] = useState<"writing" | "sending" | "sent">("writing");
  // Sending waits for the script: before it, Enter would send the form natively.
  const [ready, setReady] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setReady(true);
    const asked = new URLSearchParams(window.location.search).get("offre");
    const known = offers.find((item) => item.id === asked);
    if (known) setOffer(known.id);
  }, []);

  useEffect(() => {
    if (state === "sent") done.current?.focus();
  }, [state]);

  const right = (field: Field) => {
    if (wrong[field]) setWrong((now) => ({ ...now, [field]: undefined }));
  };
  const write = (field: Written, clean = (value: string) => value) => (value: string) => {
    setFields((now) => ({ ...now, [field]: clean(value) }));
    right(field);
  };
  const choose = (id: OfferId) => {
    setOffer(id);
    right("offer");
  };

  const chosen = offers.find((item) => item.id === offer);
  const sites = Number(fields.sites);
  const users = Number(fields.users);
  const holds = (item: (typeof offers)[number]) => (item.sites === null || sites <= item.sites) && (item.users === null || users <= item.users);
  // The offer picked is too small for the figures given: the first one that holds them is proposed, never imposed.
  const wider = chosen && !holds(chosen) ? offers.find(holds) : undefined;

  function check() {
    const missing: Partial<Record<Field, string>> = {};
    if (!offer) missing.offer = "Choisissez une offre.";
    if (!fields.company.trim()) missing.company = "Indiquez la raison sociale.";
    if (!fields.ice) missing.ice = "Indiquez l’ICE, il figure sur le devis.";
    else if (fields.ice.length !== 15) missing.ice = `L’ICE compte 15 chiffres, vous en avez saisi ${fields.ice.length}.`;
    if (!fields.sector) missing.sector = "Choisissez un secteur, même approché.";
    if (!fields.city.trim()) missing.city = "Indiquez la ville du siège.";
    if (!fields.activity.trim()) missing.activity = "Décrivez l’activité en quelques mots.";
    if (sites < 1) missing.sites = "Indiquez au moins 1 site.";
    if (users < 1) missing.users = "Indiquez au moins 1 personne.";
    if (!fields.name.trim()) missing.name = "Indiquez votre nom.";
    if (!fields.role.trim()) missing.role = "Indiquez votre fonction.";
    const email = fields.email.trim();
    if (!email) missing.email = "Indiquez votre e-mail, pour recevoir le devis.";
    else if (!emailPattern.test(email)) missing.email = "Cette adresse semble incomplète.";
    if (digits(fields.phone).length < 8) missing.phone = fields.phone.trim() ? "Ce numéro semble incomplet." : "Indiquez un numéro où vous joindre.";
    if (!agreed) missing.agreed = "Cochez cette case pour envoyer la demande.";
    return missing;
  }

  async function send(event: FormEvent) {
    event.preventDefault();
    if (state === "sending") return;
    const missing = check();
    setWrong(missing);
    const [firstWrong] = Object.keys(missing);
    if (firstWrong || !chosen) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${firstWrong}"]`)?.focus());
      return;
    }
    setState("sending");
    setNotice("");
    const sent = await deliver(
      {
        // The kind the database knows for a company asking for its space (platform migration 0010); « Offre » says what it subscribes to.
        kind: "espace",
        subject: `Souscription, offre ${chosen.name}`,
        name: fields.name.trim(),
        email: fields.email.trim(),
        company: fields.company.trim(),
        phone: fields.phone.trim(),
        message: fields.message.trim(),
        // The console and the quotes read these names: change them on both sides.
        details: {
          Offre: chosen.name,
          ICE: fields.ice,
          Secteur: fields.sector,
          Activité: fields.activity.trim(),
          Sites: fields.sites,
          Utilisateurs: fields.users,
          Ville: fields.city.trim(),
          Fonction: fields.role.trim(),
          Acceptation: "Conditions d’utilisation acceptées ; politique de confidentialité lue",
        },
      },
      trap.current?.checked ?? false,
    );
    setState(sent ? "sent" : "writing");
    if (!sent) setNotice(notSent(canSend));
  }

  return (
    <RequestFrame
      id="souscrire"
      title="Souscrire à une offre"
      first
      steps={steps}
      aside={
        <>
          Vous voulez d’abord voir la plateforme ? <Link href="/contact">Demander une démo</Link>
        </>
      }
    >
      {state === "sent" ? (
        <div className="ask is-sent" role="status">
          <h2 className="headline" ref={done} tabIndex={-1}>
            Votre demande est arrivée
          </h2>
          <p>
            Merci, {fields.name.trim()}. Nous préparons le devis de l’offre {chosen?.name} pour {fields.company.trim()} et vous l’envoyons à l’adresse{" "}
            {fields.email.trim()}.
          </p>
        </div>
      ) : (
        <form className="ask" ref={form} method="post" onSubmit={send} noValidate>
          <fieldset className="ask-offer" aria-describedby={wrong.offer ? "ask-offer-wrong" : undefined}>
            <legend>Votre offre</legend>
            {offers.map((item) => (
              <label key={item.id}>
                <input type="radio" name="offer" value={item.id} checked={offer === item.id} onChange={() => choose(item.id)} />
                <span>{item.name}</span>
              </label>
            ))}
            {wrong.offer && (
              <p className="ask-wrong" id="ask-offer-wrong">
                {wrong.offer}
              </p>
            )}
          </fieldset>

          <fieldset className="ask-group">
            <legend>Votre entreprise</legend>
            <div className="ask-pair">
              <AskInput name="company" label="Raison sociale" autoComplete="organization" max={180} value={fields.company} onWrite={write("company")} wrong={wrong.company} />
              <AskInput name="ice" label="ICE" hint="15 chiffres" inputMode="numeric" autoComplete="off" max={24} value={fields.ice} onWrite={write("ice", (value) => digits(value).slice(0, 15))} wrong={wrong.ice} />
            </div>
            <div className="ask-pair">
              <AskField name="sector" label="Secteur" wrong={wrong.sector}>
                <select {...fieldProps("sector", wrong.sector)} required value={fields.sector} onChange={(event) => write("sector")(event.target.value)}>
                  <option value="">Choisir</option>
                  {sectors.map((sector) => (
                    <option key={sector}>{sector}</option>
                  ))}
                </select>
              </AskField>
              <AskInput name="city" label="Ville du siège" autoComplete="address-level2" max={80} value={fields.city} onWrite={write("city")} wrong={wrong.city} />
            </div>
            <AskInput name="activity" label="Activité" hint="ce que fait l’entreprise" autoComplete="off" max={300} value={fields.activity} onWrite={write("activity")} wrong={wrong.activity} />
            <div className="ask-pair">
              <AskInput name="sites" label="Nombre de sites" inputMode="numeric" autoComplete="off" max={4} value={fields.sites} onWrite={write("sites", digits)} wrong={wrong.sites} />
              <AskInput name="users" label="Nombre d’utilisateurs" inputMode="numeric" autoComplete="off" max={5} value={fields.users} onWrite={write("users", digits)} wrong={wrong.users} />
            </div>
            <div className="ask-fit" role="status">
              {chosen && wider && chosen.sites !== null && chosen.users !== null && (
                <p>
                  {chosen.name} couvre {count(chosen.sites, "site")} et {count(chosen.users, "utilisateur")}. {wider.name} convient à vos chiffres.{" "}
                  <button type="button" onClick={() => choose(wider.id)}>
                    Passer à {wider.name}
                  </button>
                </p>
              )}
            </div>
          </fieldset>

          <fieldset className="ask-group">
            <legend>Votre contact</legend>
            <div className="ask-pair">
              <AskInput name="name" label="Votre nom" autoComplete="name" max={120} value={fields.name} onWrite={write("name")} wrong={wrong.name} />
              <AskInput name="role" label="Votre fonction" autoComplete="organization-title" max={120} value={fields.role} onWrite={write("role")} wrong={wrong.role} />
            </div>
            <div className="ask-pair">
              <AskInput name="email" label="Votre e-mail" type="email" inputMode="email" autoComplete="email" max={180} value={fields.email} onWrite={write("email")} wrong={wrong.email} />
              <AskInput name="phone" label="Votre téléphone" type="tel" inputMode="tel" autoComplete="tel" max={40} value={fields.phone} onWrite={write("phone")} wrong={wrong.phone} />
            </div>
            <AskField name="message" label="Précisions" hint="facultatif">
              <textarea {...fieldProps("message")} rows={3} maxLength={4000} value={fields.message} onChange={(event) => write("message")(event.target.value)} />
            </AskField>
          </fieldset>

          <div className="ask-agree" data-wrong={Boolean(wrong.agreed)}>
            <label>
              <input
                {...fieldProps("agreed", wrong.agreed)}
                type="checkbox"
                required
                checked={agreed}
                onChange={(event) => {
                  setAgreed(event.target.checked);
                  right("agreed");
                }}
              />
              <span>
                J’accepte les{" "}
                <Link href="/conditions-utilisation" target="_blank" rel="noopener">
                  conditions d’utilisation
                </Link>{" "}
                au nom de l’entreprise et j’ai lu la{" "}
                <Link href="/confidentialite" target="_blank" rel="noopener">
                  politique de confidentialité
                </Link>
                . Cette demande ne m’engage pas à acheter.
              </span>
            </label>
            {wrong.agreed && (
              <p className="ask-wrong" id="ask-agreed-wrong">
                {wrong.agreed}
              </p>
            )}
          </div>
          <label className="ask-trap" aria-hidden="true">
            <input ref={trap} type="checkbox" name="website" tabIndex={-1} autoComplete="off" />
            Ne pas cocher
          </label>
          <button type="submit" className="action" disabled={!ready || state === "sending"}>
            {state === "sending" ? "Envoi en cours" : "Recevoir mon devis"}
          </button>
          <p className="ask-notice" role="alert">
            {notice}
          </p>
        </form>
      )}
    </RequestFrame>
  );
}
