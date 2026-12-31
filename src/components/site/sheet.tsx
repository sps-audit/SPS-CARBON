import type { CSSProperties } from "react";

/*
 * The sheet: one drawing, four moments. The six lines of three documents are
 * the same six elements all along: they leave the papers, line up in the
 * register, receive their emissions, then sort themselves by weight.
 * Bars only, no figure, and nothing on how an emission is obtained (the
 * direction, 27 Dec 2026): it shows what the platform gives, not a company.
 * From the register on, a bar takes the colour of its scope, and keeps it when the lines are sorted.
 * Positions are in hundredths of the drawing's width (cqw).
 */
const papers = [
  { title: "Facture", kind: "PDF", x: 4, y: 19, turn: -7 },
  { title: "Relevé de flotte", kind: "Excel", x: 33.5, y: 10, turn: 2.5 },
  { title: "Bon de livraison", kind: "Photo", x: 63, y: 21, turn: 8 },
];

const lines = [
  { name: "Électricité", scope: 2, unit: "kWh", from: 0, quantity: 0.92, result: 0.62 },
  { name: "Gazole", scope: 1, unit: "litres", from: 1, quantity: 0.5, result: 0.94 },
  { name: "Transport", scope: 3, unit: "t.km", from: 2, quantity: 0.72, result: 0.76 },
  { name: "Propane", scope: 1, unit: "kg", from: 0, quantity: 0.36, result: 0.4 },
  { name: "Déplacements", scope: 3, unit: "km", from: 1, quantity: 0.58, result: 0.22 },
  { name: "Emballages", scope: 3, unit: "kg", from: 2, quantity: 0.44, result: 0.31 },
];

const ranks = lines.map((line) => lines.filter((other) => other.result > line.result).length);

function place(index: number): CSSProperties {
  const line = lines[index];
  const paper = papers[line.from];
  const nth = lines.slice(0, index).filter((other) => other.from === line.from).length;
  const [dx, dy] = [3.6, 14.5 + nth * 12.5];
  const a = (paper.turn * Math.PI) / 180;
  return {
    "--fx": (paper.x + dx * Math.cos(a) - dy * Math.sin(a)).toFixed(2),
    "--fy": (paper.y + dx * Math.sin(a) + dy * Math.cos(a)).toFixed(2),
    "--fr": `${paper.turn}deg`,
    "--i": index,
    "--rank": ranks[index],
    "--q": line.quantity,
    "--e": line.result,
  } as CSSProperties;
}

export function Sheet({ step }: { step: number }) {
  return (
    <div className="sheet" data-step={step} role="img" aria-label="Schéma : des factures deviennent un registre, puis un bilan, puis des priorités de réduction">
      <div className="sheet-page" />
      <div className="sheet-head" data-at="1">
        <b>Poste</b>
        <b>Quantité</b>
        <b>Unité</b>
        <b>Preuve</b>
      </div>
      <div className="sheet-head" data-at="2">
        <b>Poste</b>
        <b>Quantité</b>
        <b>Émissions</b>
      </div>
      <div className="sheet-head" data-at="3">
        <b>Par où commencer</b>
      </div>
      {papers.map((paper) => (
        <div
          key={paper.title}
          className="sheet-paper"
          style={{ "--x": paper.x, "--y": paper.y, "--turn": `${paper.turn}deg` } as CSSProperties}
        >
          <b>{paper.title}</b>
          <span>{paper.kind}</span>
        </div>
      ))}
      {lines.map((line, index) => (
        <div key={line.name} className="sheet-line" data-scope={line.scope} data-first={ranks[index] < 2} style={place(index)}>
          <span className="l-name">{line.name}</span>
          <i className="l-quantity" />
          <span className="l-unit">{line.unit}</span>
          <span className="l-proof">{papers[line.from].kind}</span>
          <i className="l-result" />
        </div>
      ))}
      <div className="sheet-plan">
        <span>Plan de réduction</span>
        <svg viewBox="0 0 570 66" aria-hidden="true">
          <path d="M4 6 H120 Q130 6 130 16 Q130 21 140 21 H260 Q270 21 270 31 Q270 36 280 36 H400 Q410 36 410 46 Q410 51 420 51 H566" pathLength="1" />
        </svg>
      </div>
    </div>
  );
}
