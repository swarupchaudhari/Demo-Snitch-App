import Redacted from "./Redacted.jsx";

const evidenceItems = [
  {
    k: "Your identity",
    v: "Never requested, never stored, never inferrable from writing style scans.",
  },
  {
    k: "Your device",
    v: "No fingerprinting scripts. No IP logging. No analytics pixels on this page.",
  },
  {
    k: "Your report",
    v: "Encrypted at rest. Only accessible via case number, not by search or browse.",
  },
  {
    k: "Your timeline",
    v: "You choose when to check back. We never email, text, or call.",
  },
];

export default function Evidence() {
  return (
    <section id="evidence" className="relative py-24 px-6 md:px-10 border-t border-white/10 paper-grain">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline gap-4 mb-14">
          <h2 className="font-type text-3xl md:text-4xl">What's protected</h2>
          <span className="font-mono text-[11px] text-paper/40">click to declassify</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
          {evidenceItems.map((item) => (
            <div key={item.k} className="border-b border-white/10 pb-6">
              <span className="font-mono text-[12px] uppercase tracking-widest text-manila">
                {item.k}
              </span>
              <p className="mt-2 text-paper/80 leading-relaxed">
                <Redacted>{item.v}</Redacted>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
