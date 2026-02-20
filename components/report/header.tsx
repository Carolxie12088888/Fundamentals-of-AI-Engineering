export function ReportHeader() {
  return (
    <header className="mb-14">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-primary text-primary-foreground font-heading font-extrabold text-[13px] tracking-[0.12em] px-3.5 py-1.5 rounded uppercase">
          Indeed x AI
        </div>
        <div className="border border-border text-muted-foreground font-mono text-[11px] tracking-[0.1em] px-3.5 py-1.5 rounded uppercase">
          Investor Intelligence - 2025
        </div>
      </div>
      <h1 className="font-heading font-extrabold text-[clamp(28px,4vw,48px)] leading-[1.1] tracking-tight mb-4 text-text">
        The Great Labor
        <br />
        <span className="text-primary">Reskilling Opportunity</span>
      </h1>
      <p className="text-muted-foreground text-[15px] max-w-[600px] leading-relaxed">
        How AI-powered reskilling bridges displaced workers from sunset
        industries into the fastest-growing roles in the economy — powered by
        Indeed{"'"}s labor market data.
      </p>
    </header>
  )
}
