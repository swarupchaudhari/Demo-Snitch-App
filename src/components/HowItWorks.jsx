const steps = [
  {
    tag: "EXHIBIT A",
    title: "Write it down",
    body: "Describe what happened in your own words. No form fields that ask who you are, what department, or how to reach you.",
  },
  {
    tag: "EXHIBIT B",
    title: "We strip the trail",
    body: "Metadata, IP, device fingerprint — scrubbed before the report ever touches storage. Even we can't trace it back.",
  },
  {
    tag: "EXHIBIT C",
    title: "Track without a name",
    body: "Your case number is the only key. Check status, add detail, or answer follow-ups without ever creating an identity.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-24 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline gap-4 mb-14">
          <h2 className="font-type text-3xl md:text-4xl">The intake process</h2>
          <span className="font-mono text-[11px] text-paper/40">3 exhibits, no witnesses</span>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div
              key={s.tag}
              className="case-tab bg-ink-2 border border-white/10 p-7 pb-9 hover:border-manila/40 transition-colors"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-stamp">{s.tag}</span>
              <h3 className="font-type text-xl mt-4 mb-3">{s.title}</h3>
              <p className="text-paper/65 text-[15px] leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
