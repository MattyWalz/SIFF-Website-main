"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function ArticlesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-28 pb-10 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-gray-900 mb-4">Insights from the Field</h1>
          <p className="text-lg text-gray-600">Research, analysis, and thought leadership in football finance</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Link href="/articles/italian-football-regional-analysis" className="group rounded-2xl border bg-white shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="relative h-80 bg-gradient-to-br from-blue-50 to-gray-100">
                <img
                  src="/article-2.jpeg"
                  alt="Italian football regional analysis"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-[#156BBC] text-white px-3 py-1 rounded-full text-sm font-medium">10 min read</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif font-semibold text-xl text-gray-900 mb-3 group-hover:text-[#156BBC] transition-colors">The Regional Game: How Italian Football Reflects the Country's Divides</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">How history, economics, and ownership shape Italy's football landscape across 19 regions. A deep dive into the regional distribution of professional clubs.</p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="text-sm text-gray-500">By Matthew Walzer, Victor Bopp, Dmitry Storozhenko & Akbar Khan Kharal</span>
                  <span className="text-[#156BBC] font-medium group-hover:underline whitespace-nowrap self-start sm:self-auto">Read article →</span>
                </div>
              </div>
            </Link>

            <Link href="/articles/payroll-efficiency-2025" className="group rounded-2xl border bg-white shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="relative h-80 bg-gradient-to-br from-blue-50 to-gray-100">
                <img
                  src="/UCL-Ball.jpeg"
                  alt="UEFA Champions League football"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-[#156BBC] text-white px-3 py-1 rounded-full text-sm font-medium">8 min read</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif font-semibold text-xl text-gray-900 mb-3 group-hover:text-[#156BBC] transition-colors">Money Provides. Efficiency Protects.</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">Why wagebill efficiency, not just wealth, defined the 2024/25 season across Europe. A comprehensive analysis of how clubs managed their financial resources.</p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="text-sm text-gray-500">By Matthew Walzer & Andreas Manolopoulos</span>
                  <span className="text-[#156BBC] font-medium group-hover:underline whitespace-nowrap self-start sm:self-auto">Read article →</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
