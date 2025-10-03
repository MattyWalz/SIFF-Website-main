import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function PartnershipsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-28 pb-10 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-gray-900 mb-4">Our Partnerships</h1>
          <p className="text-lg text-gray-600">Real working partnerships with industry leaders</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Active Partnerships */}
          <div className="mb-12">
            <h2 className="font-serif font-bold text-2xl text-gray-900 mb-6">Active Partnerships</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-start">
              {/* Blackbridge */}
              <div className="w-full max-w-md rounded-2xl border bg-white shadow-sm p-6 flex flex-col">
                <h3 className="font-serif font-semibold text-lg text-gray-900">Blackbridge</h3>
                <p className="text-gray-700 text-sm mt-2 flex-grow">Strategic partnership focused on football finance and investment opportunities.</p>
                <div className="flex items-center justify-between mt-6">
                  <span className="text-gray-500 text-sm">15 members</span>
                  <Link href="/partnerships/blackbridge" className="inline-flex items-center rounded-md bg-[#156BBC] px-4 py-2 text-white text-sm font-medium hover:bg-[#0f5aa3]">View Details</Link>
                </div>
              </div>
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
              {/* Cobh Ramblers */}
              <div className="w-full max-w-md rounded-2xl border bg-white shadow-sm p-6">
                <h3 className="font-serif font-semibold text-lg text-gray-900">Cobh Ramblers</h3>
                <p className="text-gray-700 text-sm mt-2">Strategic partnership with the Irish football club focused on financial analysis and investment opportunities.</p>
              </div>

              

              {/* Digital Athlete Ventures */}
              <div className="w-full max-w-md rounded-2xl border bg-white shadow-sm p-6">
                <h3 className="font-serif font-semibold text-lg text-gray-900">Digital Athlete Ventures</h3>
                <p className="text-gray-700 text-sm mt-2">Exploring the intersection of digital technology and athlete investment strategies.</p>
              </div>

              {/* United World */}
              <div className="w-full max-w-md rounded-2xl border bg-white shadow-sm p-6">
                <h3 className="font-serif font-semibold text-lg text-gray-900">United World</h3>
                <p className="text-gray-700 text-sm mt-2">Global football network partnership for international finance and investment insights.</p>
              </div>

              {/* Analysis for Private Investor Groups */}
              <div className="w-full max-w-md rounded-2xl border bg-white shadow-sm p-6">
                <h3 className="font-serif font-semibold text-lg text-gray-900">Analysis for Private Investor Groups</h3>
                <p className="text-gray-700 text-sm mt-2">Providing specialized financial analysis and research for private investment groups in football.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}


