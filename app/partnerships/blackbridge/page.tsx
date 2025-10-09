import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function BlackbridgePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/partnerships" className="text-sm text-gray-600 hover:text-[#156BBC]">← Back to Partnerships</Link>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-gray-900 mt-4 mb-10">Blackbridge</h1>

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
              <div className="flex justify-center mb-4 text-[#156BBC]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8"><path d="M7.5 8.25a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5Zm0 9a4.5 4.5 0 0 0-4.5 4.5.75.75 0 0 0 .75.75h7.5a.75.75 0 0 0 .75-.75 4.5 4.5 0 0 0-4.5-4.5Zm9-6.75a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm-2.25 11.25a.75.75 0 0 1-.75-.75 6 6 0 0 1 6-6 .75.75 0 0 1 .75.75v5.25a.75.75 0 0 1-.75.75h-5.25Z"/></svg>
              </div>
              <div className="text-gray-900 font-semibold text-lg">Team Size</div>
              <div className="mt-2 text-xl text-gray-700">15 members</div>
            </div>
            <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
              <div className="flex justify-center mb-4 text-[#156BBC]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8"><path d="M6.75 3A1.75 1.75 0 0 0 5 4.75v14.5C5 20.216 5.784 21 6.75 21h10.5A1.75 1.75 0 0 0 19 19.25V4.75A1.75 1.75 0 0 0 17.25 3H6.75ZM7.5 7.5h9v1.5h-9V7.5Z"/></svg>
              </div>
              <div className="text-gray-900 font-semibold text-lg">Timeline</div>
              <div className="mt-2 text-xl text-gray-700">September 2025 – Present</div>
            </div>
            <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
              <div className="flex justify-center mb-4 text-[#156BBC]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8"><path d="M3 13.5 9.75 6 15 11.25l5.25-5.25V18a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 18v-4.5Z"/></svg>
              </div>
              <div className="text-gray-900 font-semibold text-lg">Status</div>
              <div className="mt-2 text-xl text-gray-700">Ongoing</div>
            </div>
          </div>

          {/* Overview */}
          <div className="mb-10">
            <h2 className="font-serif font-bold text-xl text-gray-900 mb-3">Partnership Overview</h2>
            <p className="text-gray-700 leading-7 mb-4">
              This collaboration with Blackbridge centers on supporting live and exploratory mandates within football M&A and investment strategy. Members contribute to developing league-level investment theses, conducting financial and strategic analyses across clubs and markets, and assisting in capital raise processes. The partnership provides practical exposure to transaction-oriented work and the analytical frameworks used in professional football finance.
            </p>
            <p className="text-gray-700 leading-7">
              Details have been kept intentionally vague to protect the confidentiality and proprietary information of the firm and project stakeholders.
            </p>
          </div>

          {/* Key Working Areas */}
          <div className="mb-4">
            <h2 className="font-serif font-bold text-xl text-gray-900 mb-3">Key Working Areas</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>M&A Support</li>
              <li>League Investment Thesis</li>
              <li>Financial Analysis</li>
              <li>Capital Raises</li>
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}



