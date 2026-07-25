import Redacted from "./Redacted.jsx";
import CaseNumber from "./CaseNumber.jsx";
import StampButton from "./StampButton.jsx";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-28 px-6 md:px-10 overflow-hidden noise">
      <div className="max-w-6xl mx-auto relative">
        <div className="flex items-center gap-3 mb-8">
          <CaseNumber />
          <span className="h-px flex-1 bg-white/10"></span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/40">
            status: unopened
          </span>
        </div>

        <h1 className="font-type text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[5.4rem] max-w-4xl">
          Something's wrong.
          <br />
          <Redacted>You don't have to sign your name to say so.</Redacted>
        </h1>

        <p className="mt-8 max-w-xl text-paper/70 text-lg leading-relaxed">
          Snitch is a drop box for the truth. No accounts, no email trail, no
          metadata to subpoena. Write the report, submit it, and the only
          record left behind is the case number.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-5">
          <StampButton className="bg-manila text-ink font-mono text-[14px] font-medium px-6 py-3 rounded-sm hover:brightness-110 transition">
            Start a confidential report
          </StampButton>
          <a
            href="#how"
            className="font-mono text-[13px] text-paper/60 hover:text-paper underline underline-offset-4 focus-ring"
          >
            see how the drop works
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 max-w-lg border-t border-white/10 pt-6 gap-6 font-mono text-[12px] text-paper/50">
          <div>
            <span className="block text-2xl text-paper mb-1">0</span>
            logs kept of who you are
          </div>
          <div>
            <span className="block text-2xl text-paper mb-1">1</span>
            encrypted drop box
          </div>
          <div>
            <span className="block text-2xl text-paper mb-1">∞</span>
            ways this stays yours
          </div>
        </div>
      </div>
    </section>
  );
}
