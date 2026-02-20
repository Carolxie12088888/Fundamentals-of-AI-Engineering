"use client"

import { useInView } from "@/hooks/use-in-view"
import { Radio, Brain, Target } from "lucide-react"

const opportunities = [
  {
    icon: Radio,
    title: "Real-Time Signal",
    text: (
      <>
        Indeed{"'"}s posting data surfaces displacement{" "}
        <span className="text-accent2 font-medium">before</span> the worker
        feels it — enabling proactive reskilling, not reactive job search.
      </>
    ),
  },
  {
    icon: Brain,
    title: "Skill Graph Mapping",
    text: (
      <>
        AI matches{" "}
        <span className="text-accent2 font-medium">transferable skills</span>{" "}
        from declining roles to emerging ones — reducing retraining time and
        dropout rates.
      </>
    ),
  },
  {
    icon: Target,
    title: "Accountable Outcomes",
    text: (
      <>
        Indeed closes the loop: reskill recommendations tied to{" "}
        <span className="text-accent2 font-medium">real job postings</span>,
        not hypothetical career paths.
      </>
    ),
  },
]

export function OpportunityCards() {
  const { ref, isVisible } = useInView()

  return (
    <section className="mb-12">
      <div className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase mb-5">
        // Why Indeed Is Uniquely Positioned
      </div>
      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {opportunities.map((opp, i) => {
          const Icon = opp.icon
          return (
            <div
              key={opp.title}
              className="bg-surface border border-border rounded-lg p-5 border-t-2 border-t-accent2 transition-all duration-500"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(16px)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <Icon className="w-6 h-6 text-accent2 mb-3" />
              <h3 className="font-heading font-bold text-sm mb-1.5 text-text">
                {opp.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {opp.text}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
