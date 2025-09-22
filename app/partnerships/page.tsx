import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function PartnershipsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-gray-900 mb-4">Our Partnerships</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Real working partnerships with industry leaders</p>
          </div>

          {/* Active Partnerships */}
          <div className="mb-12">
            <h2 className="font-serif font-bold text-2xl text-gray-900 mb-6">Active Partnerships</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-start">
              {/* The Football Banker */}
              <div className="w-full max-w-md rounded-2xl border bg-white shadow-sm p-6 flex flex-col">
                <h3 className="font-serif font-semibold text-lg text-gray-900">The Football Banker</h3>
                <p className="text-gray-700 text-sm mt-2 flex-grow">Partnering to build The Footballer's Finance Curriculum, a simple and practical way to teach players about money.</p>
                <div className="flex items-center justify-between mt-6">
                  <span className="text-gray-500 text-sm">5 members</span>
                  <Link href="/partnerships/the-football-banker" className="inline-flex items-center rounded-md bg-[#156BBC] px-4 py-2 text-white text-sm font-medium hover:bg-[#0f5aa3]">View Details</Link>
                </div>
              </div>

              {/* Standard Football */}
              <div className="w-full max-w-md rounded-2xl border bg-white shadow-sm p-6 flex flex-col">
                <h3 className="font-serif font-semibold text-lg text-gray-900">Standard Football</h3>
                <p className="text-gray-700 text-sm mt-2 flex-grow">Combining rigorous data, financial modeling, and industry insight to shape football landscape understanding</p>
                <div className="flex items-center justify-between mt-6">
                  <span className="text-gray-500 text-sm">20 members</span>
                  <Link href="/partnerships/standard-football" className="inline-flex items-center rounded-md bg-[#156BBC] px-4 py-2 text-white text-sm font-medium hover:bg-[#0f5aa3]">View Details</Link>
                </div>
              </div>

              {/* Matix Capital */}
              <div className="w-full max-w-md rounded-2xl border bg-white shadow-sm p-6 flex flex-col">
                <h3 className="font-serif font-semibold text-lg text-gray-900">Matix Capital</h3>
                <p className="text-gray-700 text-sm mt-2 flex-grow">Brazil's preeminent football M&A firm, behind the transformative Botafogo deal</p>
                <div className="flex items-center justify-between mt-6">
                  <span className="text-gray-500 text-sm">10 members</span>
                  <Link href="/partnerships/matix-capital" className="inline-flex items-center rounded-md bg-[#156BBC] px-4 py-2 text-white text-sm font-medium hover:bg-[#0f5aa3]">View Details</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Partnerships */}
          <div>
            <h2 className="font-serif font-bold text-2xl text-gray-900 mb-6">Upcoming Partnerships</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-start">
              {/* Stryde */}
              <div className="w-full max-w-md rounded-2xl border bg-white shadow-sm p-6">
                <h3 className="font-serif font-semibold text-lg text-gray-900">Stryde</h3>
                <p className="text-gray-700 text-sm mt-2">Democratizing access to equity in clubs, enabling fans and investors alike to participate in the growth of the game.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}


