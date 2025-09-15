import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function MatixCapitalPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-gray-900 mb-6">Matix Capital</h1>
          <p className="text-gray-700 text-lg">
            A research-driven collaboration focusing on investment strategies in the football ecosystem with exposure to valuation and market analysis.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  )
}


