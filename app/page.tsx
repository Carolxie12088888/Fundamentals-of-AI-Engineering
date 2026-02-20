import { ReskillingMap } from "@/components/report/reskilling-map"
import { DeclineChart } from "@/components/report/decline-chart"
import { ReportFooter } from "@/components/report/footer"

export default function Page() {
  return (
    <div className="grid-bg min-h-screen">
      <main className="relative z-[1] max-w-[960px] mx-auto px-6 md:px-10 py-10 md:py-16">
        <ReskillingMap />
        <DeclineChart />
        <ReportFooter />
      </main>
    </div>
  )
}
