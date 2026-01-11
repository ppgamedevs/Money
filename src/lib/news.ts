'use server'

export interface NewsItem {
    title: string;
    link: string;
    pubDate: string;
    source: string;
}

export async function getCompanyNews(companyName: string): Promise<NewsItem[]> {
    const items: NewsItem[] = [];

    // 1. Try Real RSS
    try {
        const query = encodeURIComponent(`${companyName} Romania finance business`);
        const url = `https://news.google.com/rss/search?q=${query}&hl=ro-RO&gl=RO&ceid=RO:ro`;

        const response = await fetch(url, { next: { revalidate: 3600 } });
        const text = await response.text();

        const itemRegex = /<item>([\s\S]*?)<\/item>/g;
        let match;

        while ((match = itemRegex.exec(text)) !== null) {
            const itemContent = match[1];
            const titleMatch = itemContent.match(/<title>(.*?)<\/title>/);
            const linkMatch = itemContent.match(/<link>(.*?)<\/link>/);
            const pubDateMatch = itemContent.match(/<pubDate>(.*?)<\/pubDate>/);
            const sourceMatch = itemContent.match(/<source url=".*?">(.*?)<\/source>/);

            if (titleMatch && linkMatch) {
                items.push({
                    title: titleMatch[1].replace('<![CDATA[', '').replace(']]>', ''),
                    link: linkMatch[1],
                    pubDate: pubDateMatch ? pubDateMatch[1] : new Date().toDateString(),
                    source: sourceMatch ? sourceMatch[1] : 'Google News'
                });
            }
        }
    } catch (error) {
        console.warn('Real news fetch failed, falling back to simulation.', error);
    }

    // 2. Mock Fallback (Fill up to 4 items)
    if (items.length < 4) {
        // Deterministic mocks based on name
        const mocks = [
            {
                title: `Analiză financiară: Cum se poziționează ${companyName} în sectorul său`,
                source: 'Ziarul Financiar (Simulat)',
                daysAgo: 2
            },
            {
                title: `${companyName} anunță rezultate preliminare conform așteptărilor`,
                source: 'Bursa (Simulat)',
                daysAgo: 5
            },
            {
                title: `Perspective economice 2026: Impactul asupra ${companyName}`,
                source: 'Economedia (Simulat)',
                daysAgo: 10
            },
            {
                title: `Interviu exclusiv: Strategia de dezvoltare pentru ${companyName}`,
                source: 'Wall-Street.ro (Simulat)',
                daysAgo: 14
            }
        ];

        for (const mock of mocks) {
            if (items.length >= 4) break;

            // Validate date format to avoid hydration errors
            const date = new Date();
            date.setDate(date.getDate() - mock.daysAgo);

            items.push({
                title: mock.title,
                link: '#', // Dead link for simulation
                pubDate: date.toUTCString(),
                source: mock.source
            });
        }
    }

    return items;
}
