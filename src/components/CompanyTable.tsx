import { ArrowUpRight, TrendingUp, TrendingDown, Minus } from "lucide-react";
// ... imports
import Link from "next/link";
import { Company } from "@/lib/actions";
import CompanyLogo from "./CompanyLogo";

interface CompanyTableProps {
    companies: Company[];
}

export default function CompanyTable({ companies }: CompanyTableProps) {
    const formatCurrency = (val: number | null | undefined, currency: string = 'RON') => {
        if (!val) return "N/A";
        // Simple formatter. We assume input is usually large.
        // If we want to support EUR conversion later, we do it here.
        // For now, replacing naive '€' with correct 'RON' or dynamic currency.
        let symbol = 'RON ';
        if (currency === 'EUR') symbol = '€';
        if (currency === 'USD') symbol = '$';

        if (val >= 1000000000) return `${symbol}${(val / 1000000000).toFixed(2)}B`;
        if (val >= 1000000) return `${symbol}${(val / 1000000).toFixed(1)}M`;
        return `${symbol}${val.toLocaleString()}`;
    };

    return (
        <div className="border border-border rounded-xl bg-card shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 border-b border-border text-xs uppercase text-muted-foreground font-semibold">
                        <tr>
                            <th className="px-6 py-4 w-12">#</th>
                            <th className="px-6 py-4">Companie</th>
                            <th className="px-6 py-4">Preț</th>
                            <th className="px-6 py-4">24h %</th>
                            <th className="px-6 py-4">Valoare Piață</th>
                            <th className="px-6 py-4">Cifră Afaceri</th>
                            <th className="px-6 py-4 text-center">Scor RoMC</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {companies.map((company) => (
                            <tr key={company.id} className="group hover:bg-muted/30 transition-colors">
                                <td className="px-6 py-4 text-muted-foreground font-mono text-sm font-semibold">
                                    {company.rank || '-'}
                                </td>
                                <td className="px-6 py-4 font-medium text-foreground">
                                    <div className="flex items-center gap-3">
                                        <Link href={`/companies/${company.slug}`} className="flex-shrink-0">
                                            <div className="w-10 h-10 rounded-lg bg-white p-1 border border-border flex items-center justify-center overflow-hidden">
                                                <CompanyLogo
                                                    logoUrl={company.logoUrl}
                                                    name={company.name}
                                                    className="w-full h-full"
                                                />
                                            </div>
                                        </Link>
                                        <div>
                                            <Link href={`/companies/${company.slug}`} className="font-semibold flex items-center gap-2 hover:text-primary transition-colors">
                                                {company.name}
                                                {company.stockSymbol && <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground border border-border">{company.stockSymbol}</span>}
                                            </Link>
                                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                                                {company.city || 'România'} {company.registrationCode && `• CUI: ${company.registrationCode}`}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-mono">
                                    {company.stockPrice ? (
                                        <span className="flex items-center gap-1.5">
                                            {company.isPublic && (
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" title="Live Data"></span>
                                            )}
                                            {company.currency || 'RON'} {company.stockPrice}
                                        </span>
                                    ) : (
                                        <span className="text-muted-foreground opacity-50 text-xs">Privat</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    {company.dayChangePercent !== undefined && company.dayChangePercent !== null && !isNaN(company.dayChangePercent) ? (
                                        <div className={`flex items-center gap-1 text-xs font-bold ${company.dayChangePercent > 0 ? "text-emerald-500" :
                                            company.dayChangePercent < 0 ? "text-rose-500" : "text-muted-foreground"
                                            }`}>
                                            {company.dayChangePercent > 0 ? <TrendingUp className="w-3 h-3" /> :
                                                company.dayChangePercent < 0 ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                                            {Math.abs(company.dayChangePercent)}%
                                        </div>
                                    ) : (
                                        <span className="text-muted-foreground text-xs font-mono">—</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 font-mono text-foreground font-semibold">
                                    {formatCurrency(company.marketCap, company.currency || 'RON')}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-muted-foreground">{formatCurrency(company.latestRevenue, company.currency || 'RON')}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full border text-xs font-bold
                                        ${(company.romcScore || 0) >= 90 ? "bg-emerald-500/10 text-emerald-600 border-emerald-200" :
                                            (company.romcScore || 0) >= 80 ? "bg-blue-500/10 text-blue-600 border-blue-200" :
                                                "bg-amber-500/10 text-amber-600 border-amber-200"}`}>
                                        {company.romcScore || '-'}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <Link href={`/companies/${company.slug}`} className="inline-flex items-center justify-center p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                                        <ArrowUpRight className="w-4 h-4" />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {companies.length === 0 && (
                            <tr>
                                <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
                                    Nu au fost găsite companii.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
