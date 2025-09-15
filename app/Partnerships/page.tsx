import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function PartnershipsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-gray-900 mb-4">Partnerships</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our collaborations across football finance. New partnership details are added here.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}


