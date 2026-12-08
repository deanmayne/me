import React from "react";
import { FiLinkedin } from "react-icons/fi";
import SectionReveal from "../components/SectionReveal";
import ContactReveal from "../components/ContactReveal";
import { logAmplitudeEvent } from "../lib/analytics";

const BUTTON_CLASS =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]";

const Contact = () => (
  <section id="contact" className="border-t border-border bg-surface">
    <SectionReveal className="mx-auto max-w-content px-6 py-20 text-center">
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        Get in touch
      </h2>
      <p className="mx-auto mt-4 max-w-md text-2xl font-medium leading-snug text-text sm:text-3xl">
        Always happy to talk engineering, partnerships, non-profit work, or food and wine.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <ContactReveal
          variant="button"
          className={`${BUTTON_CLASS} bg-accent text-white`}
        />
        <a
          href="https://www.linkedin.com/in/deanmayne"
          target="_blank"
          rel="noreferrer"
          className={`${BUTTON_CLASS} border border-border text-text hover:border-accent hover:text-accent`}
          onClick={() => logAmplitudeEvent("contact:linkedinlink:click")}
        >
          <FiLinkedin size={16} />
          Connect on LinkedIn
        </a>
      </div>
    </SectionReveal>
  </section>
);

export default Contact;
