import type { CSSProperties } from "react";
import { clients } from "@/lib/home";
import { FirmMark } from "./firm-mark";

const trades = [
  { name: "Audit", text: "Nous vérifions comme un auditeur vous vérifiera." },
  { name: "Conseil", text: "Nous travaillons avec vos équipes, sur vos sites et vos documents." },
  { name: "Formation", text: "Vos équipes savent refaire le bilan l’année suivante." },
  { name: "Méthode", text: "Chaque facteur garde sa source et sa version. La méthode part des réalités marocaines et des attentes de l’export." },
];

export function Firm() {
  return (
    <section className="firm" id="cabinet" aria-labelledby="firm-title">
      <div className="firm-top">
        <FirmMark />
        <div className="firm-text">
          <h2 className="headline" id="firm-title">
            Un cabinet derrière chaque bilan
          </h2>
          <p className="firm-lead">
            SPS-CARBON est la plateforme de SafePerform, cabinet marocain d’audit, de conseil et de formation en management QHSE et RSE. Un
            consultant relit vos données avant qu’elles deviennent un rapport.
          </p>
          <dl>
            {trades.map((trade) => (
              <div key={trade.name}>
                <dt>{trade.name}</dt>
                <dd>{trade.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="firm-clients">
        <h3>Références du cabinet SafePerform</h3>
        <ul>
          {clients.map((client) => (
            <li key={client.file}>
              <img
                src={`/images/references/${client.file}.webp`}
                width={client.width}
                height={client.height}
                style={{ "--w": Math.sqrt(client.width / client.height).toFixed(3) } as CSSProperties}
                alt={client.name}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
