import { Company } from "./actions";

export interface CompanyRank {
    cityRank: number;
    industryRank: number;
    nationalRank: number;
    totalCity: number;
    totalIndustry: number;
}

export async function getCompanyRank(company: Company): Promise<CompanyRank> {
    // MOCK LOGIC for Demo
    // In a real app, this would run: 
    // SELECT COUNT(*) FROM Company WHERE city = company.city AND latestRevenue > company.latestRevenue

    // Deterministic random generator based on ID
    const seed = parseFloat(company.id) || company.name.length;

    // Top companies (high revenue) get better ranks
    const isTopTier = (company.latestRevenue || 0) > 100_000_000;

    const cityRank = isTopTier ? (seed % 10) + 1 : (seed % 500) + 50;
    const industryRank = isTopTier ? (seed % 20) + 1 : (seed % 1000) + 100;
    const nationalRank = isTopTier ? (seed % 50) + 1 : (seed % 5000) + 500;

    return {
        cityRank,
        industryRank,
        nationalRank,
        totalCity: 2500, // Mock totals
        totalIndustry: 1200
    };
}
