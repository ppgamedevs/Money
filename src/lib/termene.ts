/**
 * Termene.ro API Client
 * Docs: https://termene.ro/business-intelligence.php
 */

const TERMENE_API_KEY = process.env.TERMENE_API_KEY;
const BASE_URL = 'https://termene.ro/api/v4';

export interface TermeneCompanyData {
    cui: string;
    fiscal_value: number; // Cifra Afaceri
    net_profit: number;
    employees: number;
    debt: number;
    status: 'activ' | 'insolventa' | 'faliment' | 'dizolvare';
}

export async function getTermeneData(cui: string): Promise<TermeneCompanyData | null> {
    if (!TERMENE_API_KEY) {
        // Mock data if no key present
        if (cui === '2816464') { // Dedeman
            return {
                cui,
                fiscal_value: 12000000000, // Slightly newer data than ANAF maybe?
                net_profit: 1900000000,
                employees: 13500,
                debt: 2800000000,
                status: 'activ'
            };
        }
        return null;
    }

    try {
        const response = await fetch(`${BASE_URL}/company/${cui}`, {
            headers: {
                'Authorization': `Bearer ${TERMENE_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) throw new Error('Termene API failed');

        const data = await response.json();
        // Transform data to our interface
        // Note: Field names are hypothetical, need real API docs for exact mapping
        return {
            cui: data.cui,
            fiscal_value: data.financial?.turnover || 0,
            net_profit: data.financial?.net_profit || 0,
            employees: data.financial?.employees || 0,
            debt: data.financial?.debts || 0,
            status: data.company_status || 'activ'
        };

    } catch (error) {
        console.warn(`[Termene] Failed to fetch for ${cui}`, error);
        return null;
    }
}
