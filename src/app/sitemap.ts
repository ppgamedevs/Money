import { MetadataRoute } from 'next'
import { getCompanies } from '@/lib/actions'

export const revalidate = 3600 // revalidate every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://romarketcap.ro'

    // Fetch all companies (limit 5000 for safety, though we have fewer now)
    const { companies } = await getCompanies(undefined, undefined, 1, 5000)

    const companyUrls = companies.map((company) => ({
        url: `${baseUrl}/companies/${company.slug}`,
        lastModified: company.updatedAt || new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${baseUrl}/companies`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        ...companyUrls,
    ]
}
