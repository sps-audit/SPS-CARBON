import { createElement } from "react";

/*
 * A still heading. It used to come into focus word by word; the direction
 * read that as the stock motion of generated sites (27 Nov 2026), so headings
 * are now plain text, shown at once. The name and props stay so every page
 * keeps its call.
 */
type FocusProps = {
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
  children: string;
  /** Kept for existing calls; headings no longer wait. */
  delay?: number;
};

export function Focus({ as = "h2", className = "", id, children }: FocusProps) {
  return createElement(as, { className, id }, children);
}
