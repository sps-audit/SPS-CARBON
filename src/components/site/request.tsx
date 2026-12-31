import type { HTMLInputAutoCompleteAttribute, ReactNode } from "react";
import { cabinetContact } from "@/lib/cabinet";
import type { OfferId } from "@/lib/home";

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const digits = (value: string) => value.replace(/\D/g, "");

/** What is wrong with a phone number: none given, or too short to be called. */
export const phoneWrong = (phone: string) =>
  digits(phone).length >= 8 ? undefined : phone.trim() ? "Ce numéro semble incomplet." : "Indiquez un numéro où vous joindre.";

/** What the form says when sending fails: nothing is lost, and the phone is there. */
export const notSent = (canSend: boolean) =>
  `L’envoi n’a pas abouti. Vos réponses sont conservées ci-dessus : ${canSend ? "vous pouvez réessayer plus tard, ou nous appeler au " : "appelez-nous au "}${cabinetContact.phone}.`;

/** The meadow that closes a request, at the bottom of its `.end` section: it rises out of the white page. */
export function EndPhoto({ first }: { first: boolean }) {
  return (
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
  );
}

/** The frame of the subscription page: what happens next on the left, the form on the right, over the meadow. The demo has its own sheet (demo-request.tsx) and shares the meadow and the fields below. */
export function RequestFrame({
  id,
  title,
  first,
  offer,
  steps,
  aside,
  children,
}: {
  id: string;
  title: string;
  /** The request is the whole page: its title is the page's. */
  first: boolean;
  /** The offer chosen in the form: what happens next is numbered in its colour. */
  offer?: OfferId;
  steps: { title: string; text: string }[];
  aside: ReactNode;
  children: ReactNode;
}) {
  const Title = first ? "h1" : "h2";
  return (
    <section className="end" id={id} data-offer={offer} aria-labelledby="end-title">
      <EndPhoto first={first} />
      <div className="end-body">
        <div className="end-text">
          <Title className="headline" id="end-title">
            {title}
          </Title>
          <ol>
            {steps.map((item) => (
              <li key={item.title}>
                <b>{item.title}</b>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
          <p className="end-direct">
            Vous préférez parler tout de suite ? <a href={cabinetContact.phoneHref}>{cabinetContact.phone}</a>
          </p>
          <p className="end-direct">{aside}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

/** One question of a request: its label, its field, and what is wrong with the answer. */
export function AskField({ name, label, hint, wrong, children }: { name: string; label: string; hint?: string; wrong?: string; children: ReactNode }) {
  return (
    <div className="ask-field" data-wrong={Boolean(wrong)}>
      <label htmlFor={`ask-${name}`}>
        {label}
        {hint && <small>{hint}</small>}
      </label>
      {children}
      {wrong && <p id={`ask-${name}-wrong`}>{wrong}</p>}
    </div>
  );
}

/** What every field of a request carries: its name, and its error read aloud with it. */
export const fieldProps = (name: string, wrong?: string) => ({
  id: `ask-${name}`,
  name,
  "aria-invalid": wrong ? true : undefined,
  "aria-describedby": wrong ? `ask-${name}-wrong` : undefined,
});

export function AskInput({
  name,
  label,
  hint,
  wrong,
  value,
  onWrite,
  max,
  type = "text",
  inputMode,
  autoComplete,
}: {
  name: string;
  label: string;
  hint?: string;
  wrong?: string;
  value: string;
  onWrite: (value: string) => void;
  max: number;
  type?: "text" | "email" | "tel";
  inputMode?: "email" | "tel" | "numeric";
  autoComplete: HTMLInputAutoCompleteAttribute;
}) {
  return (
    <AskField name={name} label={label} hint={hint} wrong={wrong}>
      <input
        {...fieldProps(name, wrong)}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        maxLength={max}
        required
        value={value}
        onChange={(event) => onWrite(event.target.value)}
      />
    </AskField>
  );
}
