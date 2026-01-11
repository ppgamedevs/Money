"use client";

import { AiAnalystInsight } from "@/lib/engine-v2";
import { Sparkles, AlertTriangle, TrendingUp, CheckCircle } from "lucide-react";

interface AiAnalystProps {
    insights: AiAnalystInsight[];
    companyName: string;
}

export default function AiAnalyst({ insights, companyName }: AiAnalystProps) {
    if (!insights || insights.length === 0) return null;

    return (
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-xl p-6 relative overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-2 mb-6 relative z-10">
                <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-lg shadow-primary/25">
                    <Sparkles className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-bold text-lg leading-tight">Analiză AI <span className="text-primary">RoMarketCap</span></h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Insight-uri generate automat</p>
                </div>
            </div>

            {/* Insights Grid */}
            <div className="grid gap-4 relative z-10">
                {insights.map((insight, idx) => (
                    <div key={idx} className="bg-card/80 backdrop-blur-sm border border-border/50 p-4 rounded-lg flex gap-4 transition-all hover:border-primary/30 hover:shadow-md">
                        <div className="mt-1 flex-shrink-0">
                            {insight.type === 'positive' && <CheckCircle className="w-5 h-5 text-emerald-500" />}
                            {insight.type === 'negative' && <AlertTriangle className="w-5 h-5 text-rose-500" />}
                            {insight.type === 'neutral' && <TrendingUp className="w-5 h-5 text-amber-500" />}
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h4 className={`font-semibold text-sm ${insight.type === 'positive' ? "text-emerald-700 dark:text-emerald-400" :
                                        insight.type === 'negative' ? "text-rose-700 dark:text-rose-400" :
                                            "text-amber-700 dark:text-amber-400"
                                    }`}>
                                    {insight.title}
                                </h4>
                                {insight.metric && (
                                    <span className="text-[10px] bg-background border border-border px-1.5 py-0.5 rounded uppercase font-mono text-muted-foreground">
                                        {insight.metric}
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {insight.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                <Sparkles className="w-64 h-64 rotate-12" />
            </div>
        </div>
    );
}
