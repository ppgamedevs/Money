'use server'

import { prisma } from './db'
import { calculateScore, calculateValuation } from './engine';
import { getRealStockPrice } from './eodhd';
import { getFeatureFlags } from './features';
import { getAnafData, getAnafHistory } from './anaf';
import { getTermeneData } from './termene';
import { Company as PrismaCompany, CompanyHighlight as PrismaHighlight } from '@prisma/client';

export interface CompanyHighlight {
    id: string;
    title: string;
    content: string;
}

export interface CompanySocials {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
}

export interface Company {
    id: string;
    rank?: number; // Global rank
    slug: string;
    name: string;
    registrationCode: string; // CUI
    foundedYear: number | null;
    city: string | null;
    caenCode: string | null;
    latestRevenue: number | null;
    latestProfit?: number | null;
    employees: number | null;
    romcScore: number | null;
    valuationMin: number | null;
    valuationMax: number | null;
    isVerified?: boolean;
    updatedAt?: Date;

    // Market Data
    isPublic: boolean;
    stockSymbol?: string | null;
    stockPrice?: number | null;
    marketCap?: number | null;
    dayChangePercent?: number | null;
    currency?: string | null; // Added currency field

    // Branding
    website?: string | null;
    logoUrl?: string | null;
    socials?: CompanySocials;

    highlights?: CompanyHighlight[];
    history?: any[]; // Using any to avoid circular dependency for now, ideally AnafBilant
}

// Helper for deterministic scoring
function hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0; // Convert to 32bit integer
    }
    return hash;
}

// SIMULATOR: Generate "Live" stock price fluctuations
function getSimulatedLivePrice(company: Company): { price: number, change: number, isLive: boolean } {
    if (!company.isPublic || !company.stockPrice) return { price: 0, change: 0, isLive: false };

    const now = new Date();
    const hour = now.getHours();
    const isMarketOpen = hour >= 9 && hour < 18 && now.getDay() !== 0 && now.getDay() !== 6;

    // Seed based on Company + Hour + Minute/5 (Updates every 5 mins)
    // For demo purposes, let's update every minute or even random on refresh if user wants "dynamic"
    // Let's use 1-minute resolution for potential demo effect.
    const timeSeed = Math.floor(now.getTime() / 60000);
    const seed = parseFloat(company.id) + timeSeed; // Parsing ID might fail if slug-based ID in future, but numeric ID ok

    // Deterministic random for this minute
    const pseudoRandom = (Math.sin(seed || company.name.length) * 10000) % 1;

    // Volatility between -2% and +2%
    const volatility = (pseudoRandom * 0.04) - 0.02;

    let currentPrice = company.stockPrice * (1 + volatility);

    // Limit to 2 decimals
    currentPrice = Math.round(currentPrice * 100) / 100;

    // Recalculate change relative to "Open" (Original JSON Price)
    const changePercent = ((currentPrice - company.stockPrice) / company.stockPrice) * 100;

    return {
        price: currentPrice,
        change: Math.round(changePercent * 100) / 100,
        isLive: isMarketOpen
    };
}

// Helper to map Prisma object to App Interface
function mapPrismaToCompany(p: PrismaCompany & { highlights?: PrismaHighlight[] }): Company {
    return {
        id: p.id,
        slug: p.slug,
        name: p.name,
        registrationCode: p.registrationCode,
        foundedYear: p.foundedYear,
        city: p.city,
        caenCode: p.caenCode,
        latestRevenue: Number(p.latestRevenue), // BigInt handling if needed, but safe as number for now
        employees: p.employees,
        romcScore: p.romcScore,
        valuationMin: Number(p.valuationMin),
        valuationMax: Number(p.valuationMax),
        isPublic: p.isPublic,
        stockSymbol: p.stockSymbol,
        stockPrice: p.stockPrice ? Number(p.stockPrice) : null,
        marketCap: Number(p.marketCap),
        dayChangePercent: p.dayChangePercent ? Number(p.dayChangePercent) : null,
        currency: p.currency,
        website: p.website,
        logoUrl: p.logoUrl,
        highlights: p.highlights ? p.highlights.map(h => ({ id: h.id, title: h.title, content: h.content })) : [],
        // Socials not in Prisma Schema yet?
        // Checking seed.ts, we didn't add socials to schema.
        // If they are missing from schema, we return empty or need to add JSON field to schema.
        // For MVP, we'll return empty or mock if critical.
        socials: {}
    };
}

export async function getCompanies(search?: string, type?: string, page: number = 1, limit: number = 50) {
    try {
        const flags = await getFeatureFlags();

        const where: any = {};

        // Filter by Type
        if (type && type !== 'all') {
            if (type === 'public') {
                where.isPublic = true;
            } else if (type === 'private') {
                where.isPublic = false;
            }
        }

        // Filter by Search
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { registrationCode: { contains: search, mode: 'insensitive' } },
                { stockSymbol: { contains: search, mode: 'insensitive' } },
                { city: { contains: search, mode: 'insensitive' } }
            ];
        }

        const [companies, totalCount] = await prisma.$transaction([
            prisma.company.findMany({
                where,
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { marketCap: { sort: 'desc', nulls: 'last' } }, // Rank by Market Cap
                include: { highlights: true }
            }),
            prisma.company.count({ where })
        ]);

        const totalPages = Math.ceil(totalCount / limit);

        // Enrich with Simulation
        const enrichedCompanies = await Promise.all(companies.map(async (pComp, index) => {
            let comp = mapPrismaToCompany(pComp);

            // Assign Rank (local to page, or calculate global if needed, but pagination makes global rank hard without index)
            // For MVP list, just use offset + index
            comp.rank = ((page - 1) * limit) + index + 1;

            // Live Price Simulation for Public Companies
            if (comp.isPublic) {
                // Check flags?
                const sim = getSimulatedLivePrice(comp);
                if (sim.isLive) {
                    comp.stockPrice = sim.price;
                    comp.dayChangePercent = sim.change;
                    // Adjust Market Cap
                    if (comp.marketCap && pComp.stockPrice) {
                        const ratio = sim.price / Number(pComp.stockPrice);
                        comp.marketCap = Math.round(comp.marketCap * ratio);
                    }
                }
            }

            return comp;
        }));

        return {
            companies: enrichedCompanies,
            totalCount,
            totalPages,
            currentPage: page
        };
    } catch (error) {
        console.error('Error fetching companies:', error)
        return { companies: [], totalCount: 0, totalPages: 0, currentPage: 1 }
    }
}

export async function getCompanyBySlug(slug: string) {
    try {
        const flags = await getFeatureFlags();

        const pCompany = await prisma.company.findUnique({
            where: { slug },
            include: { highlights: true } // Relation missing "people" locally?
        });

        if (!pCompany) return null;

        const company = mapPrismaToCompany(pCompany);

        // Fetch Historical Data (5 Years)
        // Keep this API logic as "Engine" fallback
        if (company && company.registrationCode && (flags.useAnafApi || flags.useTermeneApi)) {
            try {
                const currentYear = new Date().getFullYear();
                const history = await getAnafHistory(company.registrationCode, currentYear - 6, currentYear - 1);
                company.history = history;
            } catch (e) {
                // console.error("History fetch failed", e);
            }
        }

        return company;
    } catch (error) {
        console.error('Error fetching company:', error)
        return null
    }
}
