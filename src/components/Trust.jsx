export default function Trust() {
  return (
    <section id="trust" className="relative py-24 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-10 items-start">
        <div className="md:col-span-2">
          <h2 className="font-type text-3xl md:text-4xl mb-4">The guarantee</h2>
          <p className="text-paper/65 leading-relaxed">
            A report you can't take back is a report you'll never send. So
            the deal is simple, and it only runs one direction.
          </p>
        </div>
        <div className="md:col-span-3 font-mono text-[14px] leading-loose text-paper/75 bg-ink-2 border border-white/10 p-7 perforated">
          <p>01 / We cannot see who submitted a report. The field doesn't exist.</p>
          <p>02 / We cannot be compelled to hand over what we never collected.</p>
          <p>03 / You can walk away mid-report and nothing is saved until you file it.</p>
          <p>04 / The case number is generated in your browser, not assigned by a server.</p>
        </div>
      </div>
    </section>
  );
}
