import React from "react";
import { FaStar } from "react-icons/fa";
import SectionReveal from "../components/SectionReveal";
import { MICHELIN_LIST } from "../data/michelin";
import { logAmplitudeEvent } from "../lib/analytics";
import { scrollToSection } from "../lib/scroll";

const Hero = () => (
  <section className="mx-auto flex max-w-content flex-col-reverse items-center gap-10 px-6 pb-20 pt-16 md:flex-row md:pt-24">
    <SectionReveal className="flex-1 text-center md:text-left">
      <p className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        Head of Engineering &amp; Partnerships
      </p>
      <h1 className="text-4xl font-bold leading-tight text-text sm:text-5xl">
        Hi, I&apos;m Dean Mayne.
      </h1>
      <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted md:mx-0">
        I lead engineering and partnerships at{" "}
        <a
          href="https://helloalpha.com"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-text underline decoration-accent underline-offset-4 hover:text-accent"
          onClick={() => logAmplitudeEvent("homepage:alphalink:click")}
        >
          Hello Alpha
        </a>
        , a virtual care platform for women's health. Before software, I
        spent years in fashion supply chain and inventory planning. Off the
        clock, I'm slowly eating my way through the{" "}
        <a
          href="#michelin"
          className="font-medium text-text underline decoration-accent underline-offset-4 hover:text-accent"
          onClick={(e) => {
            scrollToSection(e, "michelin");
            logAmplitudeEvent("homepage:michelinlink:click");
          }}
        >
          Michelin guide
        </a>
        .
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
        <a
          href="#experience"
          className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
          onClick={(e) => scrollToSection(e, "experience")}
        >
          See my experience
        </a>
        <a
          href="#resume"
          className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent"
          onClick={(e) => {
            scrollToSection(e, "resume");
            logAmplitudeEvent("homepage:resumelink:click");
          }}
        >
          View resume
        </a>
        <a
          href="#michelin"
          className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent"
          onClick={(e) => {
            scrollToSection(e, "michelin");
            logAmplitudeEvent("homepage:michelinlink:click");
          }}
        >
          <FaStar size={14} color="#c0392b" aria-hidden="true" />
          {MICHELIN_LIST.length} Michelin spots and counting
        </a>
      </div>
    </SectionReveal>
    <SectionReveal className="flex-1">
      <img
        src="/Headshot.jpg"
        alt="Dean Mayne"
        className="mx-auto w-64 rounded-2xl shadow-xl sm:w-80"
      />
    </SectionReveal>
  </section>
);

export default Hero;
