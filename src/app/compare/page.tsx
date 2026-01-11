
import { getCompanyBySlug } from '@/lib/actions';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: "Compară Companii | RoMarketCap",
};

export default async function ComparePage({ searchParams }: { searchParams: { ids?: string } }) {
    const ids = searchParams.ids ? searchParams.ids.split(',') : [];

    if (ids.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-3xl font-bold mb-4">Comparator Companii</h1>
                <p className="text-muted-foreground mb-8">Selectează companii pentru a le compara una lângă alta.</p>
                <Link href="/companies" className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-bold hover:opacity-90">
                    Alege Companii
                </Link>
            </div>
        );
    }

    // Fetch data in parallel
    const companies = await Promise.all(ids.map(slug => getCompanyBySlug(slug)));
    const validCompanies = companies.filter(c => c !== null);

    return (
        <div className="container mx-auto px-4 py-10 max-w-7xl overflow-x-auto">
            <h1 className="text-2xl font-bold mb-8">Comparație Detaliată</h1>

            <div className="min-w-[800px] border border-border rounded-xl bg-card shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr>
                            <th className="p-4 border-b border-border w-48 bg-muted/30 text-sm text-muted-foreground font-medium sticky left-0 z-10 backdrop-blur-sm">Metrics</th>
                            {validCompanies.map(comp => (
                                <th key={comp!.slug} className="p-4 border-b border-l border-border min-w-[200px]">
                                    <div className="flex flex-col gap-2">
                                        <div className="w-10 h-10 rounded bg-muted flex items-center justify-center font-bold uppercase text-xs">
                                            {comp!.name.substr(0, 2)}
                                        </div>
                                        <Link href={`/companies/${comp!.slug}`} className="font-bold hover:underline">
                                            {comp!.name}
                                        </Link>
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {/* RoMC Score Row */}
                        <tr className="bg-primary/5">
                            <td className="p-4 font-bold text-primary sticky left-0 bg-background/95 backdrop-blur z-10">Scor RoMC</td>
                            {validCompanies.map(comp => (
                                <td key={`${comp!.slug}-score`} className="p-4 border-l border-border">
                                    <div className="flex items-center gap-2">
                                        <div className={`
                                            w-10 h-10 rounded-lg flex items-center justify-center font-black text-white
                                            ${(comp!.romcScore || 0) >= 70 ? 'bg-emerald-500' : (comp!.romcScore || 0) >= 50 ? 'bg-yellow-500' : 'bg-red-500'}
                                        `}>
                                            {comp!.romcScore || 'N/A'}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-medium">/ 100</span>
                                    </div>
                                </td>
                            ))}
                        </tr>

                        {/* Valuation Row */}
                        <tr>
                            <td className="p-4 font-medium sticky left-0 bg-background z-10">Evaluare (Est.)</td>
                            {validCompanies.map(comp => (
                                <td key={`${comp!.slug}-val`} className="p-4 border-l border-border font-mono font-bold">
                                    {comp!.marketCap
                                        ? `€${(comp!.marketCap / 5).toLocaleString('en-US', { notation: 'compact' })}` // Rough RON->EUR
                                        : 'N/A'}
                                </td>
                            ))}
                        </tr>

                        {/* Revenue Row */}
                        <tr>
                            <td className="p-4 font-medium sticky left-0 bg-background z-10">Cifră de Afaceri</td>
                            {validCompanies.map(comp => (
                                <td key={`${comp!.slug}-rev`} className="p-4 border-l border-border">
                                    {comp!.latestRevenue
                                        ? `RON ${(comp!.latestRevenue).toLocaleString('en-US', { notation: 'compact' })}`
                                        : 'N/A'}
                                </td>
                            ))}
                        </tr>

                        {/* Profit Row */}
                        <tr>
                            <td className="p-4 font-medium sticky left-0 bg-background z-10">Profit Net</td>
                            {validCompanies.map(comp => (
                                <td key={`${comp!.slug}-prof`} className="p-4 border-l border-border">
                                    <span className={comp!.latestProfit && comp!.latestProfit > 0 ? "text-emerald-500" : "text-red-500"}>
                                        {comp!.latestProfit
                                            ? `RON ${(comp!.latestProfit).toLocaleString('en-US', { notation: 'compact' })}`
                                            : 'N/A'}
                                    </span>
                                </td>
                            ))}
                        </tr>

                        {/* Employees Row */}
                        <tr>
                            <td className="p-4 font-medium sticky left-0 bg-background z-10">Angajați</td>
                            {validCompanies.map(comp => (
                                <td key={`${comp!.slug}-emp`} className="p-4 border-l border-border">
                                    {comp!.employees?.toLocaleString() || 'N/A'}
                                </td>
                            ))}
                        </tr>

                        {/* Verified Status */}
                        <tr>
                            <td className="p-4 font-medium sticky left-0 bg-background z-10">Status Date</td>
                            {validCompanies.map(comp => (
                                <td key={`${comp!.slug}-ver`} className="p-4 border-l border-border">
                                    {comp!.isVerified ? (
                                        <Badge variant="outline" className="border-emerald-500/50 text-emerald-500 bg-emerald-500/10 gap-1">
                                            <Check className="w-3 h-3" /> Verificat
                                        </Badge>
                                    ) : (
                                        <Badge variant="outline" className="text-muted-foreground gap-1">
                                            Neverificat
                                        </Badge>
                                    )}
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
