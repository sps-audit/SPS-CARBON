import type { ReactNode } from "react";

/*
 * A panel (v13, 30 Nov 2026, the one SPS style): a calm surface, one hairline,
 * soft corners, that holds one real piece of the product. No photograph, no
 * grain, no print marks: the product is the picture. The explanation is
 * written beside or under the panel, never on it.
 * (The name "Plate" stays from the v9 "planches" so every page keeps its call.)
 */
export function Plate({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <figure className={`plate ${className}`}>
      <div className="plate-face">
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
