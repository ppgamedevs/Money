"use client";

import { useState, useEffect } from 'react';
import { Lock, User, Unlock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { checkUnlockStatus, unlockFeature, getLeadershipData, getUserPoints } from '@/lib/gamification-actions';
import { Badge } from '@/components/ui/badge';

interface LeadershipTableProps {
    companySlug: string;
    userId?: string;
}

export default function LeadershipTable({ companySlug, userId = "demo" }: LeadershipTableProps) {
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [data, setData] = useState<{ name: string, role: string, since: string }[]>([]);
    const [points, setPoints] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    const FEATURE_ID = `leadership-${companySlug}`;
    const COST = 50;

    useEffect(() => {
        // Init Load
        Promise.all([
            checkUnlockStatus(userId, FEATURE_ID),
            getLeadershipData(companySlug),
            getUserPoints(userId)
        ]).then(([unlocked, list, pts]) => {
            setIsUnlocked(unlocked);
            setData(list);
            setPoints(pts);
        });
    }, [companySlug, userId, FEATURE_ID]);

    const handleUnlock = async () => {
        if (points < COST) {
            alert(`Nu ai suficiente puncte! Ai nevoie de ${COST}, dar ai doar ${points}.`);
            return;
        }

        const confirm = window.confirm(`Deblochezi lista de acționari pentru ${COST} puncte?`);
        if (!confirm) return;

        setIsLoading(true);
        const result = await unlockFeature(userId, FEATURE_ID, COST);

        if (result.success) {
            setIsUnlocked(true);
            setPoints(result.newBalance || (points - COST));
        } else {
            alert("Eroare: " + result.message);
        }
        setIsLoading(false);
    };

    return (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mt-8">
            <div className="p-6 border-b border-border flex justify-between items-center">
                <div>
                    <h3 className="text-lg font-bold flex items-center gap-2">
                        <User className="w-5 h-5 text-primary" />
                        Administratori & Acționari
                    </h3>
                    <p className="text-sm text-muted-foreground">Structura de conducere a companiei.</p>
                </div>
                {/* Points Badge */}
                <Badge variant="secondary" className="font-mono">
                    {points} Pct
                </Badge>
            </div>

            <div className="relative">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                        <tr>
                            <th className="px-6 py-3">Nume</th>
                            <th className="px-6 py-3">Rol</th>
                            <th className="px-6 py-3">Din anul</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {data.map((row, i) => (
                            <tr key={i} className={!isUnlocked ? 'filter blur-sm select-none opacity-50' : ''}>
                                <td className="px-6 py-4 font-medium">{isUnlocked ? row.name : "Nume Ascuns ******"}</td>
                                <td className="px-6 py-4">{row.role}</td>
                                <td className="px-6 py-4">{row.since}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Locked Overlay */}
                {!isUnlocked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/10 backdrop-blur-[2px] z-10 transition-all">
                        <div className="bg-background/90 border border-primary/20 p-6 rounded-xl shadow-2xl text-center max-w-sm animate-in fade-in zoom-in-95 duration-300">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 text-primary">
                                <Lock className="w-6 h-6" />
                            </div>
                            <h4 className="font-bold text-lg mb-1">Informație Restricționată</h4>
                            <p className="text-sm text-muted-foreground mb-4">
                                Vezi numele complete ale administratorilor și acționarilor.
                            </p>
                            <Button
                                onClick={handleUnlock}
                                disabled={isLoading}
                                className="w-full gap-2 font-bold"
                            >
                                {isLoading ? "Se procesează..." : (
                                    <>
                                        <Unlock className="w-4 h-4" />
                                        Deblochează (50 Pct)
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
