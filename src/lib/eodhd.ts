const EODHD_API_TOKEN = process.env.EODHD_API_TOKEN || 'demo'; // 'demo' key works for AAPL, TSLA, etc. users need real key for BVB
const BASE_URL = 'https://eodhd.com/api';

export interface MarketQuote {
    code: string;
    timestamp: number;
    gmtoffset: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    previousClose: number;
    change: number;
    change_p: number;
}

/**
 * Fetches real-time (delayed) data from EODHD for a given symbol.
 * EODHD format for BVB is usually 'SYMBOL.BU' or 'SYMBOL.BVB' -> usually 'SYMBOL.BU' for Bucharest.
 */
export async function getRealStockPrice(symbol: string): Promise<MarketQuote | null> {
    if (!symbol) return null;

    // EODHD uses '.BU' for Bucharest, but we want to support international symbols (e.g. PATH.US)
    const ticker = symbol.includes('.') ? symbol : `${symbol}.BU`;

    try {
        const url = `${BASE_URL}/real-time/${ticker}?api_token=${EODHD_API_TOKEN}&fmt=json`;
        console.log(`Fetching live data for ${ticker}...`);

        const res = await fetch(url, { next: { revalidate: 60 } }); // Cache for 60s
        if (!res.ok) throw new Error('Failed to fetch EODHD data');

        const data = await res.json();

        // Check if valid data
        if (data && data.close) {
            return {
                code: data.code,
                timestamp: data.timestamp,
                gmtoffset: data.gmtoffset,
                open: data.open,
                high: data.high,
                low: data.low,
                close: data.close,
                volume: data.volume,
                previousClose: data.previousClose,
                change: data.change,
                change_p: data.change_p
            };
        }
        return null;
    } catch (error) {
        console.warn(`Error fetching EODHD for ${ticker}:`, error);
        return null;
    }
}
