import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function PartnershipsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-gray-900 mb-4">Partnerships</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our active collaborations and upcoming projects.
            </p>
          </div>

          {/* Active Partnerships */}
          <div className="mb-10">
            <h2 className="font-serif font-bold text-2xl text-gray-900 mb-6">Active Partnerships</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Standard Football - first */}
              <div className="flex items-start gap-4 p-6 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#156BBC]/10 flex items-center justify-center text-[#156BBC] font-bold">
                  SF
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-xl text-gray-900">Standard Football</h3>
                  <p className="text-gray-700 mt-2 mb-3">
                    Combining data analysis, financial modeling, and editorial projects forms the foundation of this partnership. Members will gain hands-on exposure to how data, finance, and strategy intersect in football, while contributing to Standard Football’s platform and developing practical industry experience. They will also engage in league and club research, valuation work, and applied analytics, bridging academic knowledge with real-world football finance.
                  </p>
                  <Link href="/partnerships/standard-football" className="text-[#156BBC] font-semibold hover:underline">
                    View Details →
                  </Link>
                </div>
              </div>

              {/* Matix Capital */}
              <div className="flex items-start gap-4 p-6 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#156BBC]/10 flex items-center justify-center text-[#156BBC] font-bold">
                  MC
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-xl text-gray-900">Matix Capital</h3>
                  <p className="text-gray-700 mt-2 mb-3">
                    A research-driven collaboration focusing on investment strategies in the football ecosystem with exposure to valuation and market analysis.
                  </p>
                  <Link href="/partnerships/matix-capital" className="text-[#156BBC] font-semibold hover:underline">
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Partnerships */}
          <div>
            <h2 className="font-serif font-bold text-2xl text-gray-900 mb-6">Upcoming</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Stryde */}
              <div className="flex items-start gap-4 p-6 rounded-2xl border bg-white shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">
                  SY
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-xl text-gray-900">Stryde</h3>
                  <p className="text-gray-700 mt-2 mb-3">Details coming soon.</p>
                </div>
              </div>

              {/* Football League Investment Thesis */}
              <div className="flex items-start gap-4 p-6 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#156BBC]/10 flex items-center justify-center text-[#156BBC] font-bold">
                  FL
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-xl text-gray-900">Football League Investment Thesis</h3>
                  <p className="text-gray-700 mt-2 mb-3">
                    Analytical project exploring league-level investment opportunities using applied valuation frameworks and data.
                  </p>
                  <Link href="/partnerships/football-league-investment-thesis" className="text-[#156BBC] font-semibold hover:underline">
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}


