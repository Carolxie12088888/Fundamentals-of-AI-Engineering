"use client"

import { useInView } from "@/hooks/use-in-view"

const stats = [
  {
    value: "\u221298%",
    color: "text-danger",
    desc: "Copywriting / Underwriting job postings \u2014 the steepest decline tracked",
  },
  {
    value: "\u221261%",
    color: "text-danger",
    desc: "Software Engineering postings \u2014 once the defining career of the decade",
  },
  {
    value: "+69%",
    color: "text-accent2",
    desc: 'YoY growth in "Founder" titles on LinkedIn \u2014 new creation economy emerging',
  },
  {
    value: "\u2191 Fast",
    color: "text-primary",
    desc: "ML Engineer, AI Security, Data Scientist \u2014 all seeing explosive posting growth",
  },
]

export function StatCards() {
  const { ref, isVisible } = useInView()

  return (
    <section className="mb-12">
      <div className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase mb-5">
        // Key Market Signals
      </div>
      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-surface border border-border rounded-lg p-5 text-center transition-all duration-500"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
              transitionDelay: `${i * 100}ms`,
            }}
          >
            <div
              className={`font-heading font-semibold text-[28px] leading-none mb-1.5 ${stat.color}`}
            >
              {stat.value}
            </div>
            <div className="text-xs text-muted-foreground leading-snug">
              {stat.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
