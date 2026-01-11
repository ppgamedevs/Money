"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Minus, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface MetricContextProps {
    metricLabel: string;
    currentValue: number;
    maxValue?: number;
}

export default function MetricContext({ metricLabel, currentValue, maxValue = 100 }: MetricContextProps) {
    const [delta, setDelta] = useState<number | null>(null);
    const [reason, setReason] = useState<string>("");

    useEffect(() => {
        // SIMULATE HISTORY
        // In a real app, this comes from DB history: history[last].score
        const seed = currentValue;
        // Deterministic simulation based on value
        const randomChange = (seed % 7) - 3; // Range -3 to +3

        setDelta(randomChange);

        // Generate Context Reasoning
        if (randomChange > 0) {
            const positiveReasons = [
                "Creștere a marjelor de profit",
                "Scădere a gradului de îndatorare",
                "Creștere a cifrei de afaceri",
                "Stabilitate a angajaților"
            ];
            setReason(positiveReasons[seed % positiveReasons.length]);
        } else if (randomChange < 0) {
            const negativeReasons = [
                "Scădere ușoară a lichidității",
                "Creștere a datoriilor pe termen scurt",
                "Volatilitate în cifra de afaceri",
                "Presiune pe marjele operaționale"
            ];
            setReason(negativeReasons[seed % negativeReasons.length]);
        } else {
            setReason("Menținere constantă a performanței");
        }

    }, [currentValue]);

    if (delta === null) return null;

    const isPositive = delta > 0;
    const isNegative = delta < 0;

    return (
        <div className="mt-4 p-3 bg-muted/30 border border-border/50 rounded-lg text-sm animate-in fade-in slide-in-from-top-1">
            <div className="flex items-center gap-2 mb-1">
                <span className="text-muted-foreground font-medium text-xs uppercase tracking-wider">
                    Context Evoluție 30 Zile
                </span>
                {isPositive ? (
                    <Badge variant="outline" className="text-emerald-500 border-emerald-500/20 bg-emerald-500/5 px-1 py-0 h-5 text-[10px]">
                        <TrendingUp className="w-3 h-3 mr-1" /> +{delta} pct
                    </Badge>
                ) : isNegative ? (
                    <Badge variant="outline" className="text-rose-500 border-rose-500/20 bg-rose-500/5 px-1 py-0 h-5 text-[10px]">
                        <TrendingDown className="w-3 h-3 mr-1" /> {delta} pct
                    </Badge>
                ) : (
                    <Badge variant="outline" className="text-muted-foreground border-border px-1 py-0 h-5 text-[10px]">
                        <Minus className="w-3 h-3 mr-1" /> Stabil
                    </Badge>
                )}
            </div>

            <p className="text-muted-foreground leading-snug flex items-start gap-2">
                <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 text-primary/50" />
                <span>
                    {isPositive ? "Îmbunătățire determinată de: " : isNegative ? "Corecție influențată de: " : "Status: "}
                    <span className="font-medium text-foreground">{reason}</span>.
                </span>
            </p>
        </div>
    );
}
