import type { CSSProperties } from "react";
import { clients, firm } from "@/lib/home";
import { FirmMark } from "./firm-mark";

export function Firm() {
  return (
    <section className="firm" id="cabinet" aria-labelledby="firm-title">
      <div className="firm-top">
        <FirmMark />
        <div className="firm-text">
          <h2 className="headline" id="firm-title">
            {firm.title}
          </h2>
          <p className="firm-lead">{firm.lead}</p>
          <dl>
            {firm.trades.map((trade) => (
              <div key={trade.name}>
                <dt>{trade.name}</dt>
                <dd>{trade.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="firm-clients">
        <h3>{firm.references}</h3>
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
