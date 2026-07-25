import { useState } from "react";

/**
 * Renders text as a black redaction bar. Clicking or pressing
 * Enter/Space reveals the text underneath, like a declassified document.
 */
export default function Redacted({ children }) {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((v) => !v);

  return (
    <span
      role="button"
      tabIndex={0}
      aria-pressed={open}
      aria-label={open ? children : "Redacted, activate to reveal"}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      className={`redact focus-ring px-1 ${open ? "revealed" : ""}`}
    >
      {children}
    </span>
  );
}
