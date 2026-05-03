export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Database Tools
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Explain why your{" "}
          <span className="text-[#58a6ff]">database queries</span>{" "}
          are slow
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Paste your SQL query and execution plan. Get instant visual breakdowns of bottlenecks and specific fixes — no guesswork.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Optimizing — $19/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">Cancel anytime. Instant access.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {["Execution Plan Parser", "Visual Query Flow", "Index Recommendations", "Timing Breakdown", "Drag & Drop Upload"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-xs px-3 py-1 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            {[
              "Unlimited query analyses",
              "Visual execution plan diagrams",
              "Index & rewrite suggestions",
              "Timing & cost breakdowns",
              "Drag-and-drop plan upload",
              "PostgreSQL, MySQL, SQLite support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Instant Access
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="text-white font-semibold mb-2">What databases are supported?</h3>
            <p className="text-[#8b949e] text-sm">PostgreSQL, MySQL, and SQLite execution plans are fully supported. You can paste EXPLAIN output or upload a JSON plan file.</p>
          </div>
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="text-white font-semibold mb-2">How does the analysis work?</h3>
            <p className="text-[#8b949e] text-sm">The tool parses your execution plan using rule-based algorithms to detect sequential scans, missing indexes, expensive joins, and other common bottlenecks — then generates visual diagrams and actionable recommendations.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel with one click from your billing portal. No contracts, no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        © {new Date().getFullYear()} QueryLens. Built for backend developers and DBAs.
      </footer>
    </main>
  )
}
