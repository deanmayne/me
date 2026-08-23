import React, { useState } from "react";
import { FiMail } from "react-icons/fi";
import { logAmplitudeEvent } from "../lib/analytics";
import { getEmail } from "../lib/contact";

const ContactReveal = ({ className = "", variant = "icon" }) => {
  const [revealed, setRevealed] = useState(false);

  if (revealed) {
    const email = getEmail();
    return (
      <a
        href={`mailto:${email}`}
        className={className}
        aria-label="Email"
        onClick={() => logAmplitudeEvent("contact:emaillink:click")}
      >
        {variant === "button" ? email : <FiMail size={18} />}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => setRevealed(true)}
      aria-label="Show contact email"
      title="Show contact email"
    >
      {variant === "button" ? (
        "Show email"
      ) : (
        <FiMail size={18} />
      )}
    </button>
  );
};

export default ContactReveal;
