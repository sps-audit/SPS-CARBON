import type { ReactNode } from "react";
import { plateEdge } from "@/lib/plates";

/*
 * A panel (v13, 30 Nov 2026, the one SPS style): a calm surface, one hairline,
 * soft corners, that holds one real piece of the product. No photograph, no
 * grain, no print marks: the product is the picture. When what it holds is the
 * demonstration's fictional company, a chip on its top edge says so. The
 * explanation is written beside or under the panel, never on it.
 * (The name "Plate" stays from the v9 "planches" so every page keeps its call.)
 */
export function Plate({
  demo = false,
  demoLabel = plateEdge.demo,
  className = "",
  children,
}: {
  /** The panel shows fictional data: say so on its edge. */
  demo?: boolean;
  /** The chip's words, when a panel names its case ("Entreprise fictive de la démonstration"). */
  demoLabel?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure className={`plate ${className}`}>
      <div className="plate-face">
        {demo && (
          <p className="plate-edge">
            <span className="demo-chip">{demoLabel}</span>
          </p>
        )}
        <div className="plate-body">{children}</div>
      </div>
    </figure>
  );
}

/*
 * The frame of a product piece on a panel: an opaque card, one hairline, a
 * soft shadow that lifts it a little from the panel.
 */
export function Bezel({ className = "", children, as: Tag = "div" }: { className?: string; children: ReactNode; as?: "div" | "li" | "article" }) {
  return (
    <Tag className={`bezel ${className}`}>
      <div className="bezel-card">{children}</div>
    </Tag>
  );
}
