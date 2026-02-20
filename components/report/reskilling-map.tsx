"use client"

import { useInView } from "@/hooks/use-in-view"
import { ArrowRight } from "lucide-react"

interface MapEntry {
  declining: { title: string; badge: string }
  emerging: {
    title: string
    skills: string[]
    growth?: string
    velPerWk?: string
  }
  arrowLabel?: string
  isNewEconomy?: boolean
}

const categories: {
  label: string
  entries: MapEntry[]
}[] = [
  {
    label: "Technology & Engineering",
    entries: [
      {
        declining: {
          title: "Software Engineer",
          badge: "-61% postings",
        },
        emerging: {
          title: "Machine Learning Engineer",
          skills: ["LangChain", "RAG", "PyTorch"],
          growth: "+0.7%/wk",
          velPerWk: "+0.7%",
        },
      },
      {
        declining: {
          title: "Full Stack Developer",
          badge: "-70% postings",
        },
        emerging: {
          title: "ML Ops Engineer",
          skills: ["MLOps", "LLMs", "Infra"],
          growth: "+21.9%",
          velPerWk: "+0.5%",
        },
      },
      {
        declining: {
          title: "Cloud / Network Engineer",
          badge: "-63% / -46%",
        },
        emerging: {
          title: "AI Security Engineer",
          skills: ["AI Security", "Zero Trust"],
          growth: "+4.4%",
          velPerWk: "+1.0%",
        },
      },
      {
        declining: {
          title: "IT Project Manager",
          badge: "-63% postings",
        },
        emerging: {
          title: "Forward Deployed Engineer",
          skills: ["AI Deployment", "Client Solutions"],
          growth: "+552.8%",
          velPerWk: "+7.9%",
        },
      },
      {
        declining: {
          title: "Enterprise Architect",
          badge: "-52% postings",
        },
        emerging: {
          title: "AI Consultant / Strategist",
          skills: ["LLMs", "MLOps", "Computer Vision"],
        },
      },
    ],
  },
  {
    label: "Data & Business",
    entries: [
      {
        declining: {
          title: "Business / Data Analyst",
          badge: "-42% postings",
        },
        emerging: {
          title: "Data Scientist / AI Trainer",
          skills: ["PyTorch", "Deep Learning"],
        },
      },
      {
        declining: { title: "SAP Consultant", badge: "-45% postings" },
        emerging: {
          title: "AI/ML Researcher",
          skills: ["PyTorch", "Deep Learning", "CV"],
        },
      },
    ],
  },
  {
    label: "Content, Finance & Legal",
    entries: [
      {
        declining: {
          title: "Bookkeeper / Accountant",
          badge: "Significant decline",
        },
        emerging: {
          title: "Information Security Specialist",
          skills: ["GRC", "Compliance"],
        },
      },
      {
        declining: {
          title: "Attorney / Legal Professional",
          badge: "Disrupted by AI",
        },
        emerging: {
          title: "AI Compliance / Governance Officer",
          skills: ["AI Regulation", "Risk", "EU AI Act"],
        },
      },
    ],
  },
  {
    label: "New Economy Roles",
    entries: [
      {
        declining: { title: "All Categories", badge: "Cross-Industry" },
        emerging: {
          title: "Founder / Enterprise Sales / AI Strategist",
          skills: ["AI Product", "GTM", "LLM Integration"],
        },
        arrowLabel: "New Path",
        isNewEconomy: true,
      },
    ],
  },
]

function MapRow({
  entry,
  delay,
}: {
  entry: MapEntry
  delay: number
}) {
  const { ref, isVisible } = useInView()
  const hasGrowth = !!entry.emerging.growth

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-[1fr_56px_1fr] items-stretch gap-0 md:gap-0 mb-3"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(12px)",
        transition: `opacity 0.4s ease-out ${delay}ms, transform 0.4s ease-out ${delay}ms`,
      }}
    >
      {/* Declining card */}
      <div className="relative bg-surface border border-border rounded-lg px-4 py-3.5 group hover:border-danger/30 transition-colors">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium leading-snug text-text">
              {entry.declining.title}
            </p>
            <span className="inline-block mt-1.5 font-mono text-[11px] text-danger/80">
              {entry.declining.badge}
            </span>
          </div>
          <span className="shrink-0 mt-0.5 flex items-center justify-center w-5 h-5 rounded bg-danger/10 text-danger">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className="opacity-70"
            >
              <path
                d="M6 2.5v7M3 6.5l3 3 3-3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>

      {/* Arrow connector — desktop */}
      <div className="hidden md:flex items-center justify-center relative">
        {/* Dashed line behind */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-accent2/30" />
        {/* Arrow pill */}
        <div className="relative z-[1] flex items-center justify-center w-8 h-8 rounded-full bg-accent2/10 border border-accent2/30">
          <ArrowRight className="w-4 h-4 text-accent2" />
        </div>
      </div>
      {/* Arrow connector — mobile */}
      <div className="flex md:hidden items-center justify-center py-1.5">
        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-accent2/10 border border-accent2/30">
          <svg
            width="14"
            height="14"
            viewBox="0 0 12 12"
            fill="none"
            className="text-accent2 rotate-90"
          >
            <path
              d="M2.5 6h7M6.5 3l3 3-3 3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Emerging card */}
      <div
        className={`relative bg-surface border border-border rounded-lg px-4 py-3.5 group hover:border-accent2/30 transition-colors ${
          entry.isNewEconomy ? "border-l-2 border-l-warn" : ""
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium leading-snug text-text">
              {entry.emerging.title}
            </p>

            {/* Growth stats row */}
            {hasGrowth && (
              <div className="flex items-center gap-2 mt-1.5">
                <span className="font-mono text-[11px] font-medium text-accent2">
                  {entry.emerging.growth} growth
                </span>
                <span className="w-px h-3 bg-border" />
                <span className="font-mono text-[11px] text-muted-foreground">
                  {entry.emerging.velPerWk}/wk velocity
                </span>
              </div>
            )}
            {!hasGrowth && entry.isNewEconomy && (
              <span className="inline-block mt-1.5 font-mono text-[11px] text-warn/80">
                +69% YoY (Founder titles)
              </span>
            )}
            {!hasGrowth && !entry.isNewEconomy && (
              <span className="inline-block mt-1.5 font-mono text-[11px] text-accent2/70">
                Emerging role
              </span>
            )}

            {/* Skill tags */}
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {entry.emerging.skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-surface2 border border-border text-muted-foreground font-mono text-[10px] px-2 py-0.5 rounded"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Trend up icon */}
          <span
            className={`shrink-0 mt-0.5 flex items-center justify-center w-5 h-5 rounded ${
              hasGrowth
                ? "bg-accent2/10 text-accent2"
                : entry.isNewEconomy
                  ? "bg-warn/10 text-warn"
                  : "bg-accent2/10 text-accent2"
            }`}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className="opacity-70"
            >
              <path
                d="M6 9.5v-7M3 5.5l3-3 3 3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  )
}

export function ReskillingMap() {
  let globalDelay = 0

  return (
    <section className="mb-14">
      {/* Section header */}
      <div className="mb-8">
        <h1 className="text-[22px] font-semibold tracking-tight text-text leading-tight">
          Job Displacement &rarr; Reskilling Map
        </h1>
        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed max-w-2xl">
          Where displaced roles are heading. Each row maps a declining position
          to its highest-potential AI-era successor, with real-time growth
          signals from Indeed job postings.
        </p>
      </div>

      {categories.map((cat) => {
        const startDelay = globalDelay
        globalDelay += cat.entries.length * 50
        return (
          <div key={cat.label} className="mb-6 last:mb-0">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase whitespace-nowrap">
                {cat.label}
              </span>
              <div className="flex-1 h-px bg-border/60" />
            </div>
            {cat.entries.map((entry, j) => (
              <MapRow
                key={entry.declining.title}
                entry={entry}
                delay={startDelay + j * 50}
              />
            ))}
          </div>
        )
      })}
    </section>
  )
}
