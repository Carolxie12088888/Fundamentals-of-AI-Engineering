const steps = [
  {
    num: "01",
    title: "Detect",
    desc: "Monitor real-time posting volume drops. Flag roles with >30% YoY decline.",
  },
  {
    num: "02",
    title: "Profile",
    desc: "Extract existing skill set from resume, work history, and job applications.",
  },
  {
    num: "03",
    title: "Match",
    desc: "AI maps transferable skills to top 3 emerging role clusters with highest posting growth.",
  },
  {
    num: "04",
    title: "Reskill",
    desc: "Surface targeted upskilling paths \u2014 certifications, bootcamps, micro-credentials \u2014 for the skill gap.",
  },
  {
    num: "05",
    title: "Apply",
    desc: "Instantly match to live job postings. Track, iterate, and close the loop on outcomes.",
  },
]

export function Funnel() {
  return (
    <section className="bg-surface border border-border rounded-xl p-8 mb-12">
      <div className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase mb-5">
        // Indeed AI Reskilling Engine — How It Works
      </div>
      <h2 className="font-heading font-bold text-base tracking-tight mb-6 text-text">
        {"From Displacement Signal \u2192 Hired"}
      </h2>
      <div className="flex flex-col lg:flex-row gap-0">
        {steps.map((step, i) => (
          <div
            key={step.num}
            className="flex-1 text-center px-3 py-5 relative border-b lg:border-b-0 lg:border-r border-border last:border-0"
          >
            <div className="font-mono text-[10px] text-primary tracking-wide mb-2">
              {step.num}
            </div>
            <div className="font-heading font-bold text-[13px] mb-1.5 text-text">
              {step.title}
            </div>
            <div className="text-[11px] text-muted-foreground leading-snug">
              {step.desc}
            </div>
            {i < steps.length - 1 && (
              <>
                <span className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-primary text-base z-10">
                  {"\u2192"}
                </span>
                <span className="block lg:hidden absolute left-1/2 -bottom-3 -translate-x-1/2 text-primary text-base z-10">
                  {"\u2193"}
                </span>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
