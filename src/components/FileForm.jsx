import { useState } from "react";
import { generateCaseNumber } from "./CaseNumber.jsx";

export default function FileForm() {
  const [text, setText] = useState("");
  const [filed, setFiled] = useState(false);
  const [caseNo, setCaseNo] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setCaseNo(generateCaseNumber());
    setFiled(true);
  };

  const reset = () => {
    setFiled(false);
    setText("");
  };

  return (
    <section id="file" className="relative py-28 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-baseline gap-4 mb-10">
          <h2 className="font-type text-3xl md:text-4xl">File a report</h2>
          <span className="font-mono text-[11px] text-paper/40">
            demo only — nothing leaves your browser
          </span>
        </div>

        {!filed ? (
          <form
            onSubmit={submit}
            className="folder-tab-shadow bg-ink-2 border border-white/10 p-7 md:p-9"
          >
            <label
              htmlFor="report"
              className="block font-mono text-[12px] uppercase tracking-widest text-manila mb-3"
            >
              What happened
            </label>
            <textarea
              id="report"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={7}
              placeholder="Write in your own words. There's no name field because there's no name to give."
              className="w-full bg-ink border border-white/10 focus-ring rounded-sm p-4 text-paper placeholder:text-paper/30 leading-relaxed resize-none"
            />
            <div className="mt-6 flex items-center justify-between flex-wrap gap-4">
              <span className="font-mono text-[12px] text-paper/40">
                {text.length} characters, 0 tracked
              </span>
              <button
                type="submit"
                className="bg-manila text-ink font-mono text-[14px] font-medium px-6 py-3 rounded-sm hover:brightness-110 transition focus-ring"
              >
                Submit report
              </button>
            </div>
          </form>
        ) : (
          <div className="folder-tab-shadow bg-ink-2 border border-terminal/40 p-9 text-center">
            <p className="font-mono text-[12px] uppercase tracking-widest text-terminal mb-3">
              received
            </p>
            <p className="font-type text-2xl mb-2">Your case number</p>
            <p className="font-mono text-2xl tracking-widest text-paper mb-6">{caseNo}</p>
            <p className="text-paper/60 max-w-md mx-auto leading-relaxed">
              Write this down somewhere only you can find it. It's the only
              way back into this case — for you or for us.
            </p>
            <button
              onClick={reset}
              className="mt-7 font-mono text-[13px] underline underline-offset-4 text-paper/60 hover:text-paper focus-ring"
            >
              file another
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
