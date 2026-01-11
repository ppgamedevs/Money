"use client";

import { Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TopBadgeProps {
    type: "City" | "Industry" | "National";
    rank: number;
    context: string; // "Bucharest" or "IT" or "Romania"
}

export default function TopBadge({ type, rank, context }: TopBadgeProps) {
    if (rank > 100) return null; // Only show for top 100

    const isGold = rank === 1;
    const isSilver = rank === 2;
    const isBronze = rank === 3;

    let colorClass = "bg-muted text-foreground border-border";
    if (isGold) colorClass = "bg-yellow-500/15 text-yellow-600 border-yellow-500/30";
    else if (isSilver) colorClass = "bg-slate-400/15 text-slate-500 border-slate-400/30";
    else if (isBronze) colorClass = "bg-orange-500/15 text-orange-600 border-orange-500/30";
    else if (rank <= 10) colorClass = "bg-primary/10 text-primary border-primary/20";

    return (
        <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-bold ${colorClass}`}>
            <Trophy className="w-3 h-3" />
            #{rank} în {context}
        </div>
    );
}
