import React from "react";
import SectionReveal from "../components/SectionReveal";
import { EXPERIENCE } from "../data/experience";

const Experience = () => (
  <section id="experience" className="border-t border-border">
    <div className="mx-auto max-w-content px-6 py-20">
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        Experience
      </h2>
      <div className="mt-10 space-y-10">
        {EXPERIENCE.map((job) => (
          <SectionReveal
            as="article"
            key={`${job.company}-${job.role}`}
            className="grid gap-2 border-b border-border pb-10 last:border-none md:grid-cols-[1fr_2fr] md:gap-8"
          >
            <div>
              {job.url ? (
                <a
                  href={job.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display text-lg font-semibold text-text hover:text-accent"
                >
                  {job.company}
                </a>
              ) : (
                <p className="font-display text-lg font-semibold text-text">
                  {job.company}
                </p>
              )}
              <p className="mt-1 text-sm text-muted">{job.period}</p>
            </div>
            <div>
              <p className="font-medium text-text">{job.role}</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted">
                {job.highlights.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
