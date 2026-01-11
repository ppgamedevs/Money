
'use client';

import { useState, useEffect } from 'react';
import { Briefcase, HandCoins, Handshake, Info, TrendingUp } from 'lucide-react';
import { submitSignal, getSignalCounts } from '@/lib/engagement-actions';

interface IntentSignalsProps {
    companySlug: string;
}

export default function IntentSignals({ companySlug }: IntentSignalsProps) {
    const [activeIntent, setActiveIntent] = useState<string | null>(null);
    const [counts, setCounts] = useState<{ invest: number, partner: number, job: number } | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        getSignalCounts(companySlug).then(data => {
            setCounts({
                invest: data.invest,
                partner: data.partner,
                job: data.job
            });
        });
    }, [companySlug]);

    const handleIntent = async (type: 'INVEST' | 'PARTNER' | 'JOB', label: string) => {
        setIsLoading(true);
        setActiveIntent(type);

        // Optimistic update
        if (counts) {
            setCounts(prev => prev ? ({ ...prev, [type.toLowerCase()]: prev[type.toLowerCase() as keyof typeof prev] + 1 }) : null);
        }

        const result = await submitSignal(companySlug, type);

        // Sync real server state
        setCounts({
            invest: result.invest,
            partner: result.partner,
            job: result.job
        });

        setIsLoading(false);
    };

    const intents = [
        {
            id: 'INVEST',
            label: 'Vreau să investesc',
            desc: 'Semnal anonim de interes pentru investiție de capital.',
            icon: HandCoins,
            color: 'text-emerald-500',
            bg: 'hover:bg-emerald-500/5 border-emerald-500/20',
            count: counts?.invest || 0
        },
        {
            id: 'PARTNER',
            label: 'Parteneriat Comercial',
            desc: 'Interes pentru distribuție, furnizare sau integrare.',
            icon: Handshake,
            color: 'text-blue-500',
            bg: 'hover:bg-blue-500/5 border-blue-500/20',
            count: counts?.partner || 0
        },
        {
            id: 'JOB',
            label: 'Vreau să mă angajez',
            desc: 'Semnal că există talent disponibil pentru această companie.',
            icon: Briefcase,
            color: 'text-purple-500',
            bg: 'hover:bg-purple-500/5 border-purple-500/20',
            count: counts?.job || 0
        },
    ] as const;

    return (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Barometru de Interes
                </h3>
                <div className="group relative">
                    <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 bg-popover text-popover-foreground text-xs p-3 rounded-lg shadow-xl border border-border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                        Aceste semnale ajută fondatorii să înțeleagă presiunea reală din piață. Tu rămâi anonim.
                    </div>
                </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
                Semnalele sunt agregate din ultimele 30 de zile. Fondatorii văd doar direcțiile de interes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {intents.map((intent) => {
                    const isActive = activeIntent === intent.id;
                    return (
                        <button
                            key={intent.id}
                            // @ts-ignore
                            onClick={() => handleIntent(intent.id, intent.label)}
                            disabled={!!activeIntent || isLoading}
                            className={`
                                relative flex flex-col items-start p-4 rounded-xl border transition-all text-left h-full
                                ${intent.bg}
                                ${isActive ? 'ring-2 ring-primary bg-primary/5' : 'bg-muted/10'}
                                ${activeIntent && !isActive ? 'opacity-40 grayscale' : 'hover:scale-[1.02]'}
                            `}
                        >
                            <div className="flex justify-between w-full mb-3">
                                <div className={`p-2 rounded-lg bg-background border border-border ${intent.color}`}>
                                    <intent.icon className="w-5 h-5" />
                                </div>
                                {intent.count > 0 && (
                                    <span className="bg-background/80 backdrop-blur-sm border border-border/50 text-xs font-mono font-bold px-2 py-1 rounded-md text-foreground/70">
                                        {intent.count}
                                    </span>
                                )}
                            </div>

                            <span className="text-sm font-bold mb-1 block">{intent.label}</span>
                            <span className="text-xs text-muted-foreground leading-snug">{intent.desc}</span>

                            {isActive && isLoading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-background/50 rounded-xl">
                                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {activeIntent && (
                <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                        <p className="text-sm">
                            <span className="font-semibold text-primary">Semnal înregistrat!</span>
                            <br />
                            <span className="text-muted-foreground mt-1 block">
                                Mulțumim pentru feedback. Datele au fost actualizate în timp real.
                            </span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
