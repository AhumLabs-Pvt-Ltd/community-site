import Drawing from "../handdrawn/Drawing.jsx";
import Section from "./Section.jsx";
import { building } from "../content.js";
import { buildingScenes } from "../scenes.js";

const SHAPES = ["hr1", "hr3", "hr2", "hr1"];

const SCENE_LABELS = [
  "An owl reviews a knowledge card with a clipboard.",
  "A beaver in a hard hat arranges data schema cards.",
  "An otter rides a small boat with an Ahum sail in the sandbox fleet.",
  "A raccoon sets up a laptop for agent tools.",
];

export default function Building() {
  return (
    <Section id="building" title={building.title}>
      <p className="max-w-3xl">{building.intro}</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {building.items.map((item, i) => (
          <li key={item.title} className={`hd-card ${SHAPES[i]}`}>
            <Drawing
              viewBox="0 0 200 124"
              scene={buildingScenes[i]}
              label={SCENE_LABELS[i]}
              className="mx-auto max-w-56"
            />
            <h3 className="mt-2 text-3xl">{item.title}</h3>
            <p className="mt-1 text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 flex max-w-3xl items-start gap-3">
        <InkAnchor />
        <span>{building.outro}</span>
      </p>
    </Section>
  );
}

// A small pen-drawn anchor that marks the closing line of the section as a note. Static on
// purpose: it sits next to text.
function InkAnchor() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="mt-0.5 h-7 w-7 shrink-0"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="16.2" cy="5.6" r="2.6" />
      <path d="M16.1 8.3 C 16.4 14, 15.8 20, 16.2 27.4" />
      <path d="M10.4 12.6 C 14 12.1, 18.4 12.9, 21.9 12.3" />
      <path d="M5.2 18.6 C 6.4 24.6, 11 27.6, 16.2 27.4 C 21.4 27.3, 25.8 24.2, 26.9 18.3" />
      <path d="M3.4 20.6 L 5.2 18.4 L 7.6 20" />
      <path d="M24.6 19.8 L 27 18.2 L 28.7 20.5" />
    </svg>
  );
}
