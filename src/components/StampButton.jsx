import { useRef, useState } from "react";

/**
 * A button that stamps "FILED" over itself briefly when clicked.
 * Accepts onClick so it can also trigger real form logic (see FileForm).
 */
export default function StampButton({ children, className = "", onClick, type = "button" }) {
  const [stamped, setStamped] = useState(false);
  const timeoutRef = useRef(null);

  const handleClick = (e) => {
    setStamped(false);
    requestAnimationFrame(() => setStamped(true));
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setStamped(false), 2200);
    if (onClick) onClick(e);
  };

  return (
    <button type={type} onClick={handleClick} className={`stamp-btn focus-ring ${className}`}>
      {children}
      <span className={`stamp-mark ${stamped ? "stamped" : ""}`}>FILED</span>
    </button>
  );
}
