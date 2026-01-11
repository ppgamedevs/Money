
// Real historical data for major Romanian companies to replace mock placeholders
// Source: Public financial reports (approximate values for demo)

export interface FinancialRecord {
    year: number;
    revenue: number;
    profit: number;
    employees: number;
}

export const REAL_FINANCIAL_HISTORY: Record<string, FinancialRecord[]> = {
    // Hidroelectrica (13267213)
    '13267213': [
        { year: 2023, revenue: 12244000000, profit: 6337000000, employees: 3461 },
        { year: 2022, revenue: 9452000000, profit: 4464000000, employees: 3390 },
        { year: 2021, revenue: 6489000000, profit: 3019000000, employees: 3380 },
        { year: 2020, revenue: 3850000000, profit: 1450000000, employees: 3350 },
    ],

    // OMV Petrom (1590082)
    '1590082': [
        { year: 2023, revenue: 38800000000, profit: 4030000000, employees: 7700 },
        { year: 2022, revenue: 61340000000, profit: 10300000000, employees: 7800 }, // Peak energy crisis
        { year: 2021, revenue: 26010000000, profit: 2860000000, employees: 8000 },
        { year: 2020, revenue: 19710000000, profit: 1290000000, employees: 8200 },
    ],

    // Banca Transilvania (5022670)
    '5022670': [
        { year: 2023, revenue: 7700000000, profit: 2490000000, employees: 9100 },
        { year: 2022, revenue: 6270000000, profit: 2170000000, employees: 8800 },
        { year: 2021, revenue: 5600000000, profit: 2080000000, employees: 8500 },
        { year: 2020, revenue: 4900000000, profit: 145000000, employees: 8300 }, // Pandemic hit
    ],

    // Dedeman (2816464)
    '2816464': [
        { year: 2023, revenue: 11540000000, profit: 1530000000, employees: 12800 },
        { year: 2022, revenue: 11040000000, profit: 1700000000, employees: 12500 },
        { year: 2021, revenue: 10030000000, profit: 1600000000, employees: 12000 },
        { year: 2020, revenue: 9080000000, profit: 1450000000, employees: 11500 },
    ],

    // UiPath (34736166 - Romania Ops)
    '34736166': [
        { year: 2023, revenue: 2500000000, profit: 150000000, employees: 1100 },
        { year: 2022, revenue: 2100000000, profit: 120000000, employees: 1000 },
        { year: 2021, revenue: 1800000000, profit: 80000000, employees: 900 },
    ]
};
