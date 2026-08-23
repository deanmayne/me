import React, { useState } from "react";
import { FiDownload, FiFileText } from "react-icons/fi";
import SectionReveal from "../components/SectionReveal";
import { logAmplitudeEvent } from "../lib/analytics";

const RESUME_PATH = "/Dean_Mayne_Resume.pdf";

const Resume = () => {
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="resume" className="border-t border-border">
      <SectionReveal className="mx-auto flex max-w-content flex-col items-center gap-8 px-6 py-20">
        <div className="text-center">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Resume
          </h2>
          {revealed ? (
            <a
              href={RESUME_PATH}
              download
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
              onClick={() => logAmplitudeEvent("resume:download")}
            >
              <FiDownload size={16} />
              Download PDF
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                setRevealed(true);
                logAmplitudeEvent("resume:reveal");
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              <FiFileText size={16} />
              Show resume
            </button>
          )}
        </div>
        {revealed && (
          <iframe
            src={RESUME_PATH}
            title="Dean Mayne's résumé"
            className="h-[80vh] w-full max-w-[800px] rounded-xl border border-border shadow-sm"
          >
            <p className="p-6 text-sm text-muted">
              Your browser can&apos;t preview PDFs inline. Use the download
              button above instead.
            </p>
          </iframe>
        )}
      </SectionReveal>
    </section>
  );
};

export default Resume;
