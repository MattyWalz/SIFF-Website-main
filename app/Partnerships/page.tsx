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
              Explore our active and recent collaborations across football finance.
            </p>
          </div>

          <div className="space-y-10">
            {/* Standard Football - should be higher than Matix */}
            <div className="border rounded-lg p-6">
              <h2 className="font-serif font-semibold text-2xl text-gray-900 mb-2">Standard Football</h2>
              <p className="text-gray-700 mb-4">
                Combining data analysis, financial modeling, and editorial projects forms the foundation of this partnership. Members will gain hands-on exposure to how data, finance, and strategy intersect in football, while contributing to Standard Football’s platform and developing practical industry experience. They will also engage in league and club research, valuation work, and applied analytics, bridging academic knowledge with real-world football finance.
              </p>
              <Link href="/partnerships/standard-football" className="text-[#156BBC] font-semibold hover:underline">
                View Standard Football →
              </Link>
            </div>

            {/* Matix Capital */}
            <div className="border rounded-lg p-6">
              <h2 className="font-serif font-semibold text-2xl text-gray-900 mb-2">Matix Capital</h2>
              <p className="text-gray-700 mb-4">
                A research-driven collaboration focusing on investment strategies in the football ecosystem with exposure to valuation and market analysis.
              </p>
              <Link href="/partnerships/matix-capital" className="text-[#156BBC] font-semibold hover:underline">
                View Matix Capital →
              </Link>
            </div>

            {/* Football League Investment Thesis */}
            <div className="border rounded-lg p-6">
              <h2 className="font-serif font-semibold text-2xl text-gray-900 mb-2">Football League Investment Thesis</h2>
              <p className="text-gray-700 mb-4">
                Analytical project exploring league-level investment opportunities using applied valuation frameworks and data.
              </p>
              <Link href="/partnerships/football-league-investment-thesis" className="text-[#156BBC] font-semibold hover:underline">
                View Project →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}


