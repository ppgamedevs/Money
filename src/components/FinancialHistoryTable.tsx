"use client";

import { FinancialYear } from "@/lib/engine-v2";
import { TrendingUp, TrendingDown, Minus, Lock } from "lucide-react";
import Link from "next/link";

interface FinancialHistoryTableProps {
    history: FinancialYear[];
    currency: string;
    isPro?: boolean;
}

export default function FinancialHistoryTable({ history, currency, isPro = false }: FinancialHistoryTableProps) {
    const formatMoney = (val: number) => {
        if (Math.abs(val) >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
        if (Math.abs(val) >= 1000) return `${(val / 1000).toFixed(1)}K`;
        return val.toLocaleString();
    };

    const formatPercent = (val: number) => `${(val * 100).toFixed(1)}%`;

    // Free users see only latest 3 years
    const visibleHistory = isPro ? history : history.slice(0, 3);
    const lockedHistory = isPro ? [] : history.slice(3);

    return (
        <div className="relative border border-border rounded-xl bg-card shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-xs uppercase text-muted-foreground font-semibold">
                        <tr>
                            <th className="px-6 py-4">An Fiscal</th>
                            <th className="px-6 py-4">Cifră Afaceri</th>
                            <th className="px-6 py-4">Creștere</th>
                            <th className="px-6 py-4">Profit Net</th>
                            <th className="px-6 py-4">Marjă Netă</th>
                            <th className="px-6 py-4 hidden md:table-cell">EBITDA</th>
                            <th className="px-6 py-4 hidden md:table-cell">Datorii</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {visibleHistory.map((h, i) => (
                            <tr key={h.year} className="hover:bg-muted/30 transition-colors">
                                <td className="px-6 py-4 font-mono font-bold">{h.year}</td>
                                <td className="px-6 py-4 font-mono font-medium">{formatMoney(h.revenue)} {currency}</td>
                                <td className="px-6 py-4">
                                    <div className={`flex items-center gap-1 font-bold text-xs ${h.revenueGrowth > 0 ? "text-emerald-500" : h.revenueGrowth < 0 ? "text-rose-500" : "text-muted-foreground"
                                        }`}>
                                        {h.revenueGrowth > 0 ? <TrendingUp className="w-3 h-3" /> : h.revenueGrowth < 0 ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                                        {formatPercent(h.revenueGrowth)}
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-mono font-semibold text-foreground">
                                    {formatMoney(h.profit)} {currency}
                                </td>
                                <td className="px-6 py-4 text-muted-foreground">
                                    {formatPercent(h.profitMargin)}
                                </td>
                                <td className="px-6 py-4 font-mono hidden md:table-cell text-muted-foreground">
                                    {formatMoney(h.ebitda)} {currency}
                                </td>
                                <td className="px-6 py-4 font-mono hidden md:table-cell text-muted-foreground">
                                    {formatMoney(h.debt)} {currency}
                                </td>
                            </tr>
                        ))}

                        {/* Locked Rows (Blurred) */}
                        {lockedHistory.map((h, i) => (
                            <tr key={h.year} className="opacity-50 blur-sm select-none pointer-events-none grayscale">
                                <td className="px-6 py-4 font-mono font-bold">{h.year}</td>
                                <td className="px-6 py-4 font-mono font-medium">Locked</td>
                                <td className="px-6 py-4">Locked</td>
                                <td className="px-6 py-4 font-mono font-semibold">Locked</td>
                                <td className="px-6 py-4">Locked</td>
                                <td className="px-6 py-4 hidden md:table-cell">Locked</td>
                                <td className="px-6 py-4 hidden md:table-cell">Locked</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Lock Overlay */}
            {!isPro && lockedHistory.length > 0 && (
                <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-background via-background/80 to-transparent flex flex-col items-center justify-end pb-8">
                    <div className="bg-background/80 backdrop-blur-md border border-primary/20 p-6 rounded-2xl shadow-xl text-center max-w-sm">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Lock className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="font-bold text-lg mb-1">Deblochează Istoricul Complet</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Vezi toate datele financiare din ultimii 7 ani și analizele detaliate de risc.
                        </p>
                        <Link href="/pricing" className="inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-2 rounded-lg font-bold hover:bg-primary/90 transition-colors w-full">
                            Treci la PRO
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
