import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/login', '/private/'],
        },
        sitemap: 'https://romarketcap.ro/sitemap.xml',
    }
}
