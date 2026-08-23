import React from "react";
import { FaStar } from "react-icons/fa";
import SectionReveal from "../components/SectionReveal";
import { MICHELIN_LIST } from "../data/michelin";
import { logAmplitudeEvent } from "../lib/analytics";
import { camelCase } from "../lib/text";

const STAR_RED = "#c0392b";

const Stars = ({ count }) => (
  <span
    className="flex shrink-0 gap-0.5"
    aria-label={`${count} Michelin star${count > 1 ? "s" : ""}`}
  >
    {Array.from({ length: count }).map((_, i) => (
      <FaStar key={i} size={14} color={STAR_RED} />
    ))}
  </span>
);

const Michelin = () => (
  <section id="michelin" className="border-t border-border bg-surface">
    <SectionReveal className="mx-auto max-w-content px-6 py-20">
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        Off The Clock
      </h2>
      <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-text sm:text-3xl">
        An ever-growing Michelin list — {MICHELIN_LIST.length} restaurants
        and counting.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MICHELIN_LIST.map((r) =>
          r.closed ? (
            <div
              key={r.name}
              className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-bg px-5 py-4 opacity-60"
            >
              <span className="font-medium text-text">
                {r.name} <span className="text-xs text-muted">(closed)</span>
              </span>
              <Stars count={r.stars} />
            </div>
          ) : (
            <a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-bg px-5 py-4 transition-shadow hover:shadow-md hover:border-accent"
              onClick={() =>
                logAmplitudeEvent(`michelin:${camelCase(r.name)}link:click`)
              }
            >
              <span className="font-medium text-text">{r.name}</span>
              <Stars count={r.stars} />
            </a>
          )
        )}
      </div>
    </SectionReveal>
  </section>
);

export default Michelin;
