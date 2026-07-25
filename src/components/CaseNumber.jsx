import { useState } from "react";

function generateCaseNumber() {
  const year = new Date().getFullYear();
  const digits = Math.floor(100000 + Math.random() * 899999);
  return `SNX-${year}-${digits}`;
}

export default function CaseNumber() {
  const [num] = useState(generateCaseNumber);
  return (
    <span className="font-mono text-[13px] tracking-wider text-manila/80">
      {num}
    </span>
  );
}

export { generateCaseNumber };
