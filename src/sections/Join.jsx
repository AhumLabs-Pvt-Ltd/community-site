import OutArrow from "./OutArrow.jsx";
import Section from "./Section.jsx";
import { join } from "../content.js";

const SHAPES = ["hr1", "hr2", "hr3"];

// Loose pen loops, one per step, so the numbers look circled by hand in a notebook.
// Each starts and ends in a slightly different place and overshoots, like a real pen stroke.
const LOOPS = [
  "M33 7 C 20 3, 6 11, 6 27 C 6 43, 19 51, 31 50 C 45 49, 54 39, 53 25 C 52 12, 42 5, 28 8",
  "M14 12 C 22 4, 41 3, 50 14 C 58 25, 53 44, 38 50 C 24 55, 7 46, 6 30 C 5 19, 11 11, 21 7",
  "M47 13 C 39 4, 20 3, 11 13 C 3 23, 5 41, 18 49 C 30 56, 47 50, 52 37 C 56 26, 53 17, 43 10",
];

// Static on purpose: the cards already settle in on scroll, and that's enough motion here.
function StepNumber({ n }) {
  return (
    <span className="relative inline-grid h-14 w-14 place-items-center" aria-hidden="true">
      <svg
        viewBox="0 0 58 56"
        className="absolute inset-0 h-full w-full"
        focusable="false"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={LOOPS[(n - 1) % LOOPS.length]} />
      </svg>
      <span className="hd-display relative text-4xl leading-none text-accent">{n}</span>
    </span>
  );
}

// A small pen doodle in the corner of each step card: a star (star the repos), a speech
// bubble (say hi in Discussions) and a pencil (correct or add a card). Static and decorative.
const DOODLES = [
  [
    "M20 5 C 21.5 9.5, 23 13, 24.5 15 C 28.5 15.3, 32 15.4, 35 15.8 C 32 18.5, 29.3 21, 27.2 23 C 28 27, 29 31, 29.6 34.5 C 26 32.6, 23 30.8, 20 29 C 17 30.9, 14 32.7, 10.6 34.6 C 11.4 31, 12.3 27, 13 23.2 C 10.4 20.8, 7.8 18.4, 5 15.8 C 8.5 15.4, 12 15.1, 15.6 14.9 C 17 11.5, 18.4 8.2, 20.3 4.6",
  ],
  [
    "M8 9 C 15 6.5, 26 6.3, 33 8.6 C 36 13, 36 20, 33.5 24 C 27 26, 20 26, 15 25.3 C 12.5 28.5, 10 31, 7 33 C 8 30, 8.8 27, 9 24.5 C 5.5 21, 4.8 13, 8.3 8.7",
    "M13 16.5 L 13.4 16.6 M20 16.4 L 20.4 16.5 M27 16.3 L 27.4 16.4",
  ],
  [
    "M9 31 C 9.6 28.5, 10.3 26, 11 23.8 C 17 17.5, 23 11.5, 28.6 6 C 31 6.7, 33 8.6, 34 11.2 C 28.4 17, 22.5 23, 16.4 29 C 14 29.8, 11.5 30.5, 9.2 31.2",
    "M25.4 9.2 C 27.6 10, 29.6 12, 30.6 14.3",
    "M6 35 C 14 34, 22 34.6, 33 34.2",
  ],
];

function StepDoodle({ i }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className="absolute right-4 top-4 h-10 w-10"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {DOODLES[i % DOODLES.length].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

// No sign-up forms here. Do not collect personal data until there is a privacy policy.
export default function Join() {
  return (
    <Section id="join" title={join.title}>
      <ol className="grid gap-5 md:grid-cols-3">
        {join.steps.map((step, i) => (
          <li key={step.title} className={`hd-card relative ${SHAPES[i]}`}>
            <StepDoodle i={i} />
            <StepNumber n={i + 1} />
            <h3 className="text-3xl">{step.title}</h3>
            {step.href ? (
              <a href={step.href} className="ink-link mt-1 block">
                {step.body}
              </a>
            ) : (
              <p className="mt-1 text-muted">{step.body}</p>
            )}
          </li>
        ))}
      </ol>
      <a
        href={join.cta.href}
        className="hd-btn primary clicky hr2 mt-8 inline-flex items-center gap-2 text-2xl no-underline"
      >
        {join.cta.label}
        <OutArrow className="h-4 w-4" stroke="currentColor" strokeWidth={3} />
      </a>
    </Section>
  );
}
