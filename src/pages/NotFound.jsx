import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { logAmplitudeEvent } from "../lib/analytics";

const NotFound = () => {
  useEffect(() => {
    logAmplitudeEvent("404page:page:load");
  }, []);

  return (
    <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-6 py-32 text-center">
      <h1 className="font-display text-5xl font-bold text-text">404</h1>
      <p className="max-w-sm text-muted">
        This page doesn&apos;t exist yet, but you can head back{" "}
        <Link
          to="/"
          className="font-medium text-accent hover:underline"
        >
          home
        </Link>{" "}
        or check out my{" "}
        <a
          href="https://github.com/deanmayne"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-accent hover:underline"
          onClick={() => logAmplitudeEvent("404page:githublink:click")}
        >
          GitHub
        </a>
        .
      </p>
    </div>
  );
};

export default NotFound;
