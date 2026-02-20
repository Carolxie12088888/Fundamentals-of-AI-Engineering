export function ThesisStrip() {
  return (
    <div className="border border-primary bg-primary/[0.07] rounded-lg px-6 py-4 mb-12 flex items-center gap-4">
      <div className="font-mono text-[10px] tracking-[0.15em] text-primary uppercase whitespace-nowrap">
        Thesis
      </div>
      <div className="text-sm text-text leading-relaxed">
        Indeed holds workers{" "}
        <strong className="text-accent2">accountable</strong> to the shift:
        using real-time posting data to identify displacement risk, match
        transferable skills, and accelerate the transition into{" "}
        <strong className="text-accent2">
          AI-native, high-demand roles
        </strong>{" "}
        — before talent becomes structurally unemployable.
      </div>
    </div>
  )
}
