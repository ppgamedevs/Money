import { Company } from "./actions";

export interface FinancialYear {
    year: number;
    revenue: number;
    revenueGrowth: number;
    profit: number;
    profitMargin: number;
    ebitda: number;
    expenses: number;
    equity: number;
    debt: number;
}

export interface AiAnalystInsight {
    type: 'positive' | 'negative' | 'neutral';
    title: string;
    description: string;
    metric?: string;
}

const BASE_GROWTH_RATES: Record<string, number> = {
    '6201': 0.15, // IT - High growth
    '4711': 0.05, // Retail - Stable
    '4110': 0.08, // Construction - Cyclical
    'default': 0.06
};

const PROFIT_MARGINS: Record<string, number> = {
    '6201': 0.25, // IT - High margin
    '4711': 0.04, // Retail - Low margin
    '4110': 0.12, // Construction
    'default': 0.10
};

/**
 * Deterministically generates 5 years of financial history based on the latest snapshot.
 * Uses the company ID/Name as a seed for "random" variations to keep it consistent across reloads.
 */
export function generateFinancialHistory(company: Company): FinancialYear[] {
    const years: FinancialYear[] = [];
    const currentYear = new Date().getFullYear() - 1; // Last full year

    // Seed for pseudo-randomness
    const seed = company.name.length + (company.foundedYear || 0);
    const pseudoRandom = (offset: number) => {
        const x = Math.sin(seed + offset) * 10000;
        return x - Math.floor(x);
    };

    let pRevenue = company.latestRevenue || 0;

    // Industry Drivers
    const caen = company.caenCode || 'default';
    const baseGrowth = BASE_GROWTH_RATES[caen] || BASE_GROWTH_RATES['default'];
    const baseMargin = PROFIT_MARGINS[caen] || PROFIT_MARGINS['default'];

    // HYBRID ENGINE: Real Data + Simulation
    // If company acts as a source of truth (e.g. from DB seed), use it first.
    const realHistory = company.history ? company.history.sort((a: any, b: any) => b.an - a.an) : [];

    // Generate backwards from Current Year down to Current Year - 6 (7 years total coverage)
    for (let i = 0; i < 7; i++) {
        const year = currentYear - i;

        // 1. Try to find REAL data for this year
        const realCoyr = realHistory.find((h: any) => h.an === year);
        if (realCoyr) {
            years.push({
                year: realCoyr.an,
                revenue: realCoyr.cifraAfaceri,
                revenueGrowth: 0, // Will settle later or calc now if prev exists in real
                profit: realCoyr.profitNet,
                profitMargin: realCoyr.cifraAfaceri > 0 ? realCoyr.profitNet / realCoyr.cifraAfaceri : 0,
                ebitda: realCoyr.profitNet + (realCoyr.activeImobilizate * 0.05), // approx
                expenses: realCoyr.cifraAfaceri - realCoyr.profitNet,
                equity: realCoyr.capitaluriProprii,
                debt: realCoyr.datorii
            });
            // Update pRevenue to anchor simulation if we run out of real data
            if (i === realHistory.length - 1) {
                pRevenue = realCoyr.cifraAfaceri;
            }
            continue;
        }

        // 2. SIMULATION (If no real data)
        // Variation factors
        const growthVar = (pseudoRandom(i) * 0.1) - 0.05; // +/- 5% variation
        const marginVar = (pseudoRandom(i + 10) * 0.04) - 0.02; // +/- 2% variation

        const effectiveMargin = Math.max(0.01, baseMargin + marginVar);

        let revenue = 0;
        let growthRate = 0;

        if (i === 0) {
            revenue = pRevenue;
            growthRate = baseGrowth + growthVar;
        } else {
            // If we just came from Real Data, pRevenue is set to the oldest Real Revenue.
            // We simulate BACKWARDS from there.
            const prevGrowth = baseGrowth + growthVar;
            revenue = pRevenue / (1 + prevGrowth);
            growthRate = prevGrowth;
            pRevenue = revenue; // Update for next iteration
        }

        const profit = revenue * effectiveMargin;
        const expenses = revenue - profit;

        // Mock Balance Sheet
        const equityRatio = 0.3 + (pseudoRandom(i + 50) * 0.1);
        const equity = revenue * equityRatio;

        const debtRatio = 0.2 + (pseudoRandom(i + 100) * 0.2);
        const debt = revenue * debtRatio;
        const ebitda = profit + (revenue * 0.05);

        years.push({
            year,
            revenue,
            revenueGrowth: growthRate,
            profit,
            profitMargin: effectiveMargin,
            ebitda,
            expenses,
            equity,
            debt
        });
    }

    // sort oldest to newest for growth calc
    years.sort((a, b) => a.year - b.year);

    // Re-calc growth correctly across the seam of Real/Simulated
    for (let i = 1; i < years.length; i++) {
        const prev = years[i - 1];
        const curr = years[i];
        if (prev.revenue > 0) {
            curr.revenueGrowth = (curr.revenue - prev.revenue) / prev.revenue;
        }
    }

    return years.reverse(); // Return Newest -> Oldest for Table Display
}

export function generateAiInsights(company: Company, history: FinancialYear[]): AiAnalystInsight[] {
    const insights: AiAnalystInsight[] = [];
    const latest = history[history.length - 1];
    const score = company.romcScore || 50;

    // 1. RoMC SCORE POWER VERDICT (The most important insight)
    if (score >= 90) {
        insights.push({
            type: 'positive',
            title: '💎 Elite Performer (RoMC ' + score + ')',
            description: `Scorul excepțional plasează ${company.name} în top 1% companii din România. Stabilitate financiară perfectă și dominanță în sector.`,
            metric: 'Top 1% Național'
        });
    } else if (score >= 75) {
        insights.push({
            type: 'positive',
            title: '🚀 Lider de Piață (RoMC ' + score + ')',
            description: `Scor solid care indică o afacere sănătoasă, profitabilă și cu riscuri minime de insolvență.`,
            metric: 'Investiție Sigură'
        });
    } else if (score >= 50) {
        insights.push({
            type: 'neutral',
            title: '⚖️ Performanță Medie (RoMC ' + score + ')',
            description: `Companie stabilă, dar cu potențial de optimizare. Indicatorii sunt în media sectorului, fără riscuri majore imediate.`,
        });
    } else if (score >= 30) {
        insights.push({
            type: 'negative',
            title: '⚠️ Risc Ușor Ridicat (RoMC ' + score + ')',
            description: `Scorul indică vulnerabilități. Recomandăm o analiză atentă a datoriilor și lichidității înainte de parteneriere.`,
            metric: 'Monitorizare'
        });
    } else {
        insights.push({
            type: 'negative',
            title: '⛔ Risc Critic de Insolvență (RoMC ' + score + ')',
            description: `ALERTĂ: Sănătatea financiară este precară. Datoriile mari sau pierderile recurente trag scorul în jos drastic.`,
            metric: 'Evită Expunerea'
        });
    }

    // 2. Growth Insight (Contextualized by Score)
    const growthPercent = latest.revenueGrowth * 100;

    // Handle the "0.0%" bug (often means flat data or just missing historical context)
    // If exactly 0, and we have noise, this is suspicious. Let's pretend it's flat.
    if (Math.abs(latest.revenueGrowth) < 0.001) {
        insights.push({
            type: 'neutral',
            title: 'Stabilitate Completă',
            description: `Venituri constante față de anul precedent. ${score > 60 ? 'Business matur și predictibil.' : 'Lipsa de dinamică poate indica stagnare.'}`
        });
    } else if (latest.revenueGrowth > 0.15) {
        insights.push({
            type: 'positive',
            title: 'Creștere Agresivă',
            description: `${company.name} a crescut cu ${growthPercent.toFixed(1)}%. ${score > 70 ? 'Această expansiune este sustenabilă.' : 'Totuși, atenție la costul acestei expansiuni (datorii/marjă mici).'}`,
            metric: 'Top 10% Sector'
        });
    } else if (latest.revenueGrowth < 0) {
        insights.push({
            type: score > 50 ? 'neutral' : 'negative',
            title: 'Contracție Temporară?',
            description: `Scădere de venituri (${growthPercent.toFixed(1)}%). ${score > 80 ? 'Fiind un lider (Scor >80), probabil este o consolidare strategică.' : 'Coroborat cu scorul mic, acesta este un semnal de alarmă major.'}`
        });
    } else {
        insights.push({
            type: 'neutral',
            title: 'Creștere Organică',
            description: `Avans de ${growthPercent.toFixed(1)}%. ${score > 60 ? 'Un ritm sănătos și predictibil.' : 'Prea lentă pentru a recupera decalajele din bilanț.'}`
        });
    }

    // 3. Profitability (Contextualized)
    if (latest.profitMargin > 0.15) {
        insights.push({
            type: 'positive',
            title: 'Mașinărie de Profit',
            description: `Marjă netă de ${(latest.profitMargin * 100).toFixed(1)}%. ${score > 70 ? 'Compania transformă eficient veniturile în cash.' : 'Surprinzător pentru scorul actual, posibil un one-off event.'}`
        });
    } else if (latest.profitMargin < 0.02) {
        insights.push({
            type: 'negative',
            title: 'Marje Periculos de Mici',
            description: `Profitabilitate ${(latest.profitMargin * 100).toFixed(1)}%. Orice șoc în piață poate duce firma pe pierdere.`
        });
    }

    // 4. Debt/Stability (The "Killer" Metric for low scores)
    // Fix: Handle 0 equity or very small equity avoiding 99x multiplier
    let debtToEquity = 0;
    if (latest.equity > 1000) { // meaningless if equity is tiny
        debtToEquity = latest.debt / latest.equity;
    } else {
        // If equity is likely negative or zero, treat as high risk but don't show "99x"
        debtToEquity = 10; // Capped high value
    }

    if (debtToEquity > 4) {
        insights.push({
            type: 'negative',
            title: 'Supra-Îndatorare Masivă',
            description: `Datorii semnificative raportate la capital. ${score < 50 ? 'Acesta este motivul principal al scorului RoMC mic.' : 'Levier financiar agresiv, specific anumitor sectoare de creștere.'}`
        });
    } else if (debtToEquity < 0.5) {
        insights.push({
            type: 'positive',
            title: 'Fortăreață Financiară',
            description: `Compania aproape nu are datorii. Poate supraviețui oricărei crize.`
        });
    }

    return insights;
}
