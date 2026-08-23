import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiGithub, FiInstagram, FiLinkedin, FiMenu, FiX } from "react-icons/fi";
import { logAmplitudeEvent } from "../lib/analytics";
import { scrollToSection } from "../lib/scroll";
import ThemeToggle from "./ThemeToggle";

const HOME_ANCHORS = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Michelin List", id: "michelin" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

const NAV_LINK_CLASS =
  "text-sm font-medium text-muted transition-colors hover:text-accent";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="font-display text-xl font-semibold tracking-tight text-text"
          onClick={() => logAmplitudeEvent("navbar:homepagelink:click")}
        >
          Dean Mayne
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {HOME_ANCHORS.map((item) => (
            <a
              key={item.label}
              href={`#${item.id}`}
              className={NAV_LINK_CLASS}
              onClick={(e) => {
                scrollToSection(e, item.id);
                logAmplitudeEvent(
                  `navbar:${item.label.toLowerCase().replace(/\s+/g, "")}link:click`
                );
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://github.com/deanmayne"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted transition-colors hover:text-accent"
            onClick={() => logAmplitudeEvent("navbar:githublink:click")}
          >
            <FiGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/deanmayne"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-muted transition-colors hover:text-accent"
            onClick={() => logAmplitudeEvent("navbar:linkedinlink:click")}
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href="https://www.instagram.com/deanmayne"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-muted transition-colors hover:text-accent"
            onClick={() => logAmplitudeEvent("navbar:instagramlink:click")}
          >
            <FiInstagram size={18} />
          </a>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-text"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-4 border-t border-border px-6 py-4 md:hidden">
          {HOME_ANCHORS.map((item) => (
            <a
              key={item.label}
              href={`#${item.id}`}
              className={NAV_LINK_CLASS}
              onClick={(e) => {
                scrollToSection(e, item.id);
                setOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-4 pt-1">
            <a
              href="https://github.com/deanmayne"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-muted hover:text-accent"
            >
              <FiGithub size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/deanmayne"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-accent"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href="https://www.instagram.com/deanmayne"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-muted hover:text-accent"
            >
              <FiInstagram size={18} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
