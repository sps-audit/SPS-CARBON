import { steps } from "@/lib/steps";
import { phasePlate as pp } from "@/lib/plates";

/*
 * Home, "Comment se déroule une mission": the five steps as a ledger, the
 * platform's reading style (v14, 1 Dec 2026): one row per step, named columns
 * for what the client brings and what they receive, hairlines between rows.
 * No card, no shadow. No durations: the calendar is fixed during the scoping call.
 */
export function PhasePlate() {
  return (
    <table className="schedule">
      <caption className="sr-only">Les cinq étapes d’une mission SPS-CARBON</caption>
      <thead>
        <tr>
          <th scope="col">Étape</th>
          <th scope="col">{pp.give}</th>
          <th scope="col">{pp.get}</th>
        </tr>
      </thead>
      <tbody>
        {steps.map((step, n) => (
          <tr key={step.title}>
            <th scope="row">
              <span className="schedule-n" aria-hidden="true">
                {String(n + 1).padStart(2, "0")}
              </span>
              {step.title}
            </th>
            <td data-label={pp.give}>{step.give}</td>
            <td data-label={pp.get}>{step.get}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
