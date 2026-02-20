"use client"

import { useInView } from "@/hooks/use-in-view"

const bars = [
  { label: "Copywriter / Underwriter", pct: 98 },
  { label: "Full Stack Developer", pct: 70 },
  { label: "IT Project Manager", pct: 63 },
  { label: "Cloud Engineer", pct: 63 },
  { label: "Software Engineer", pct: 61 },
  { label: "Enterprise Architect", pct: 52 },
  { label: "Network Engineer", pct: 46 },
  { label: "SAP Consultant", pct: 45 },
  { label: "Business / Data Analyst", pct: 42 },
]

export function DeclineChart() {
  const { ref, isVisible } = useInView()

  return (
    <section
      ref={ref}
      className="bg-surface border border-border rounded-xl overflow-hidden mb-14"
    >
      <div className="px-6 py-5 border-b border-border">
        <h2 className="text-base font-semibold tracking-tight text-text">
          Job Posting Decline
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Sunset roles by percentage decrease in Indeed postings, 2023 - 2025
        </p>
      </div>

      <div className="px-6 py-5 flex flex-col gap-2">
        {bars.map((bar, i) => (
          <div
            key={bar.label}
            className="grid grid-cols-[140px_1fr_52px] items-center gap-3"
          >
            <span className="text-xs text-muted-foreground text-right truncate leading-none">
              {bar.label}
            </span>
            <div className="h-5 bg-surface2 rounded overflow-hidden">
              <div
                className="h-full rounded bg-danger/70 transition-all duration-1000 ease-out"
                style={{
                  width: isVisible ? `${bar.pct}%` : "0%",
                  transitionDelay: `${150 + i * 40}ms`,
                }}
              />
            </div>
            <span className="font-mono text-[11px] font-medium text-danger text-right tabular-nums">
              -{bar.pct}%
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
