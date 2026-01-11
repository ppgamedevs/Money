
export interface ValuationResult {
    min: number;
    max: number;
    marketCap: number; // The "display" number (usually mid-point or conservative estimate)
    methodology: string;
}

export interface ScoreResult {
    total: number; // 0-100
    breakdown: {
        financials: number; // 0-40
        stability: number;  // 0-30
        momentum: number;   // 0-30
    }
    riskClass: 'LOW' | 'MEDIUM' | 'HIGH';
}

/**
 * RoMC Valuation Engine v1
 * Uses Revenue Multiples based on CAEN codes (Industry).
 */
export function calculateValuation(revenue: number, profit: number | null | undefined, caenCode: string | null): ValuationResult {
    // Default multiple if unknown industry
    let baseMultiple = 1.5;

    // Simple Industry Mapping based on CAEN (2-digit or 4-digit)
    // Real logic would be more granular
    if (caenCode) {
        if (caenCode.startsWith('62')) baseMultiple = 4.5; // IT & Software
        else if (caenCode.startsWith('47')) baseMultiple = 0.8; // Retail
        else if (caenCode.startsWith('41') || caenCode.startsWith('42') || caenCode.startsWith('43')) baseMultiple = 0.6; // Construction
        else if (caenCode.startsWith('86')) baseMultiple = 2.0; // Healthcare
        else if (caenCode.startsWith('29') || caenCode.startsWith('25')) baseMultiple = 1.0; // Manufacturing
    }

    // Profitability Helper: If high margin, boost multiple
    if (profit && revenue > 0) {
        const margin = profit / revenue;
        if (margin > 0.20) baseMultiple *= 1.25; // High margin premium
        if (margin < 0.05) baseMultiple *= 0.85; // Low margin penalty
    }

    // Calculate
    const estimatedWebValue = revenue * baseMultiple;

    // Create Range (-20% / +25%)
    const min = estimatedWebValue * 0.8;
    const max = estimatedWebValue * 1.25;

    return {
        min,
        max,
        marketCap: estimatedWebValue,
        methodology: `Revenue Multiple (${baseMultiple.toFixed(1)}x) based on Industry CAEN ${caenCode || 'General'}`
    };
}

/**
 * RoMC Scoring Engine v1
 * Calculates 0-100 score based on data availability and financials.
 */
export function calculateScore(revenue: number, profit: number | null | undefined, employees: number | null, foundedYear: number | null): ScoreResult {
    let financials = 0; // Max 40
    let stability = 0;  // Max 30
    let momentum = 0;   // Max 30

    // 1. Financials (40)
    // Scale revenue score log-based. 
    // 1M = 10pts, 10M = 20pts, 100M = 30pts, 1B+ = 40pts
    if (revenue > 0) {
        const revScore = Math.min(40, Math.log10(revenue) * 5);
        financials = Math.max(5, revScore); // Min 5 just for having revenue
    }

    // Profit Boost
    if (profit && profit > 0) {
        financials = Math.min(40, financials + 5);
    }

    // 2. Stability (30)
    // Based on Age
    const currentYear = new Date().getFullYear();
    if (foundedYear) {
        const age = currentYear - foundedYear;
        if (age > 15) stability = 30;
        else if (age > 10) stability = 25;
        else if (age > 5) stability = 20;
        else stability = 10;
    } else {
        stability = 5; // Unknown age penalty
    }

    // 3. Momentum (30)
    // Based on employee count (proxy for size/growth capability in MVP)
    if (employees && employees > 500) momentum = 30;
    else if (employees && employees > 100) momentum = 25;
    else if (employees && employees > 10) momentum = 15;
    else momentum = 5;

    const total = Math.min(99, Math.floor(financials + stability + momentum));

    let riskClass: 'LOW' | 'MEDIUM' | 'HIGH' = 'MEDIUM';
    if (total > 80) riskClass = 'LOW';
    if (total < 40) riskClass = 'HIGH';

    return {
        total,
        breakdown: { financials, stability, momentum },
        riskClass
    };
}
