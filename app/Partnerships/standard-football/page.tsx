import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function StandardFootballPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-gray-900 mb-6">Standard Football</h1>
          <p className="text-gray-700 text-lg">
            Combining data analysis, financial modeling, and editorial projects forms the foundation of this partnership. Members will gain hands-on exposure to how data, finance, and strategy intersect in football, while contributing to Standard Football’s platform and developing practical industry experience. They will also engage in league and club research, valuation work, and applied analytics, bridging academic knowledge with real-world football finance.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  )
}


