import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://siffofficial.org'
  
  // Get current date for lastModified
  const currentDate = new Date()
  
  // Define static routes
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/partnerships`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ]

  // Define dynamic content routes
  const articles = [
    'italian-football-regional-analysis',
    'payroll-efficiency-2025'
  ]

  const partnerships = [
    'football-league-investment-thesis',
    'matix-capital',
    'standard-football',
    'the-football-banker'
  ]

  // Generate article routes
  const articleRoutes = articles.map((article) => ({
    url: `${baseUrl}/articles/${article}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Generate partnership routes
  const partnershipRoutes = partnerships.map((partnership) => ({
    url: `${baseUrl}/partnerships/${partnership}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Combine all routes
  return [...staticRoutes, ...articleRoutes, ...partnershipRoutes]
}

