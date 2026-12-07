import { Bezel } from "./plate";
import { screenLedgers, type LedgerId, type ScreenLedger as Ledger } from "@/lib/screen-ledgers";

/*
 * A screen of the platform, drawn as a ledger (7 Dec 2026): flat, one fine
 * border, the screen's name in its top bar, then a table with named columns,
 * rows between hairlines and coloured states (green done, amber to check).
 * No company, no person, no figure: it shows what the screen holds.
 * Content lives in src/lib/screen-ledgers.ts. On a phone only the first,
 * second and state columns stay, so a row never wraps into a column of words.
 */
export function ScreenLedger({ id, className = "" }: { id: LedgerId; className?: string }) {
  const ledger: Ledger = screenLedgers[id];
  const hasState = ledger.rows.some((row) => row.state);
  return (
    <Bezel className={`capture-bezel sl is-${ledger.kind} ${className}`}>
      <p className="sl-bar">
        <span className="sl-brand">SPS-CARBON</span>
        <span className="sl-title">{ledger.title}</span>
      </p>
      <table className="sl-table">
        <thead>
          <tr>
            {ledger.columns.map((column, n) => (
              <th key={column} scope="col" className={cellClass(n, ledger.columns.length, hasState)}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ledger.rows.map((row) => (
            <tr key={row.cells[0]}>
              {row.cells.map((cell, n) =>
                n === 0 ? (
                  <th key={cell} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={cell} className={cellClass(n, ledger.columns.length, hasState)}>
                    {cell}
                  </td>
                ),
              )}
              {row.state && (
                <td className="sl-state-cell">
                  <span className={`sl-state is-${row.state.tone}`}>{row.state.label}</span>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </Bezel>
  );
}

/* Columns after the second, other than the state, step aside on a phone. */
function cellClass(n: number, count: number, hasState: boolean) {
  if (hasState && n === count - 1) return "sl-state-cell";
  return n >= 2 ? "sl-extra" : undefined;
}
