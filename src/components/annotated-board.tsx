import { Plate, Bezel } from "./plate";
import { Shot } from "./platform-capture";
import { captures, demoCase } from "@/lib/demo-case";
import { plateEdge } from "@/lib/plates";

/*
 * The real dashboard of the demonstration, annotated (home, v12): numbered
 * marks placed on the capture, their legend beside it (home-page.tsx). The
 * capture follows the site's theme (light in the light version, dark in the
 * dark one: the hidden one is never downloaded). Both captures share one
 * layout (1440 x 900) and the positions were read off it, so the marks hold
 * in both themes and at every size.
 */
const board = captures[0];

export const boardNotes = [
  {
    x: 95,
    y: 9.4,
    title: "Soumettre au consultant",
    text: "La collecte prête, le bilan part en revue chez la consultante SafePerform.",
  },
  {
    x: 43.3,
    y: 38.7,
    title: "Le total et les trois scopes",
    text: "Recalculés à chaque saisie, comparés à l’année de référence.",
  },
  {
    x: 20.6,
    y: 59.2,
    title: "Fiabilité et incertitude",
    text: "À côté du total : chaque chiffre dit ce qu’il vaut.",
  },
  {
    x: 81.1,
    y: 85.3,
    title: "La trajectoire vers 2030",
    text: "L’objectif de −30 % et ce qu’il reste à réduire.",
  },
];

export function AnnotatedBoard() {
  return (
    <Plate className="board-plate">
      <Bezel className="capture-bezel">
        <div className="board-shot">
          <Shot id={board.id} theme="clair" alt={`${board.alt} Bilan ${demoCase.current.year}.`} sizes="(max-width: 1000px) 92vw, 820px" />
          <Shot id={board.id} theme="sombre" alt={`${board.alt} Bilan ${demoCase.current.year}.`} sizes="(max-width: 1000px) 92vw, 820px" />
          <ol className="board-marks" aria-hidden="true">
            {boardNotes.map((note, n) => (
              <li key={note.title} style={{ left: `${note.x}%`, top: `${note.y}%` }}>
                {n + 1}
              </li>
            ))}
          </ol>
        </div>
      </Bezel>
      <p className="plate-caption">Tableau de bord · capture de la plateforme, {plateEdge.demoCase.toLowerCase()}</p>
    </Plate>
  );
}
