import React from "react";
import SectionReveal from "../components/SectionReveal";
import { logAmplitudeEvent } from "../lib/analytics";

const About = () => (
  <section id="about" className="border-t border-border bg-surface">
    <SectionReveal className="mx-auto max-w-content px-6 py-20">
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        About
      </h2>
      <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-text sm:text-3xl">
        I lead engineering and partnerships at Hello Alpha, with a
        background as a full stack engineer building products in
        JavaScript and Python, and in fashion supply chain and inventory
        planning before that.
      </p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        I'm an EU citizen, bilingual in English and French, a wine
        connoisseur, an on-and-off volleyball player, and a frequent
        Southwest flyer. My toolbelt includes Python,
        JavaScript, TypeScript, and Ruby, with frameworks like Flask,
        FastAPI, Rails, React, React Native, NestJS, and Next.js, on AWS,
        Vercel, and Railway. You can find more of my work on{" "}
        <a
          href="https://www.linkedin.com/in/deanmayne"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-text underline decoration-accent underline-offset-4 hover:text-accent"
          onClick={() => logAmplitudeEvent("homepage:linkedinlink:click")}
        >
          LinkedIn
        </a>{" "}
        or{" "}
        <a
          href="https://github.com/deanmayne"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-text underline decoration-accent underline-offset-4 hover:text-accent"
          onClick={() => logAmplitudeEvent("homepage:githublink:click")}
        >
          GitHub
        </a>
        .
      </p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        Ask me about my{" "}
        <a
          href="http://reclaimfoundation.org"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-text underline decoration-accent underline-offset-4 hover:text-accent"
          onClick={() => logAmplitudeEvent("homepage:reclaimlink:click")}
        >
          non-profit work
        </a>
        .
      </p>
    </SectionReveal>
  </section>
);

export default About;
