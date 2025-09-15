"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function PartnershipsPage() {
  const partnerships = [
    {
      title: "Standard Football",
      href: "/partnerships/standard-football",
      description:
        "Combining data analysis, financial modeling, and editorial projects forms the foundation of this partnership.",
    },
    {
      title: "Matix Capital",
      href: "/partnerships/matix-capital",
      description:
        "Exploring investment strategies and financial analysis within the football ecosystem.",
    },
    {
      title: "Football League Investment Thesis",
      href: "/partnerships/football-league-investment-thesis",
      description:
        "A research-driven thesis evaluating league dynamics, valuation frameworks, and capital allocation.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-gray-900 mb-4">Partnerships</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our active partnerships and initiatives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partnerships.map((p) => (
              <Card key={p.href} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 flex flex-col h-full">
                  <h3 className="font-serif font-semibold text-xl text-gray-900 mb-3">{p.title}</h3>
                  <p className="text-gray-600 mb-6 flex-1">{p.description}</p>
                  <Link
                    className="text-[#156BBC] hover:text-[#0f5aa3] font-semibold cursor-pointer hover:underline transition-all duration-200"
                    href={p.href}
                  >
                    View Partnership →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
