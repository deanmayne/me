import React from "react";
import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import { logAmplitudeEvent } from "../lib/analytics";
import ContactReveal from "./ContactReveal";

const ICON_CLASS =
  "grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:text-accent";

const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="mx-auto flex max-w-content items-center justify-center gap-2 px-6">
      <ContactReveal className={ICON_CLASS} />
      <a
        href="https://github.com/deanmayne"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className={ICON_CLASS}
        onClick={() => logAmplitudeEvent("footer:githublink:click")}
      >
        <FiGithub size={18} />
      </a>
      <a
        href="https://www.linkedin.com/in/deanmayne"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className={ICON_CLASS}
        onClick={() => logAmplitudeEvent("footer:linkedinlink:click")}
      >
        <FiLinkedin size={18} />
      </a>
      <a
        href="https://www.instagram.com/deanmayne"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className={ICON_CLASS}
        onClick={() => logAmplitudeEvent("footer:instagramlink:click")}
      >
        <FiInstagram size={18} />
      </a>
    </div>
    <p className="mt-4 text-center text-xs text-muted">
      &copy; {new Date().getFullYear()} Dean Mayne
    </p>
  </footer>
);

export default Footer;
