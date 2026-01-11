
'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Clock, CheckCircle } from 'lucide-react';
import { submitPrediction, getUserPredictions, Prediction } from '@/lib/engagement-actions';
import { Button } from '@/components/ui/button';

interface PredictionWidgetProps {
    companySlug: string;
    userId?: string;
}

export default function PredictionWidget({ companySlug, userId = "user_demo" }: PredictionWidgetProps) {
    const [activePrediction, setActivePrediction] = useState<Prediction | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        getUserPredictions(userId).then(list => {
            // Find active prediction for this company
            const active = list.find(p => p.companySlug === companySlug && p.status === 'ACTIVE');
            setActivePrediction(active || null);
            setIsLoading(false);
        });
    }, [companySlug, userId]);

    const handlePredict = async (direction: 'UP' | 'DOWN') => {
        setIsLoading(true);
        const res = await submitPrediction(userId, companySlug, direction);
        if (res.success && res.prediction) {
            setActivePrediction(res.prediction);
        }
        setIsLoading(false);
    };

    if (isLoading) return <div className="animate-pulse h-24 bg-muted/20 rounded-xl" />;

    return (
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="font-bold text-sm flex items-center gap-2">
                        Micro-Predicție
                        <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">BETA</span>
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                        Cum crezi că va evolua Scorul RoMC în 30 zile?
                    </p>
                </div>
            </div>

            {activePrediction ? (
                <div className="bg-muted/30 border border-border rounded-lg p-4 text-center animate-in fade-in zoom-in-95">
                    <div className="flex flex-col items-center gap-2">
                        <div className={`
                            w-12 h-12 rounded-full flex items-center justify-center mb-1
                            ${activePrediction.direction === 'UP' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}
                        `}>
                            {activePrediction.direction === 'UP' ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
                        </div>
                        <div className="font-medium text-sm">
                            Ai pariat pe <span className={activePrediction.direction === 'UP' ? 'text-emerald-500 font-bold' : 'text-red-500 font-bold'}>
                                {activePrediction.direction === 'UP' ? 'CREȘTERE' : 'SCĂDERE'}
                            </span>
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1.5 bg-background border border-border px-2 py-1 rounded-full">
                            <Clock className="w-3 h-3" />
                            Rezultat pe {new Date(activePrediction.targetDate).toLocaleDateString('ro-RO')}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-3">
                    <Button
                        variant="outline"
                        className="h-auto flex-col py-4 hover:bg-emerald-500/5 hover:text-emerald-600 hover:border-emerald-500/50"
                        onClick={() => handlePredict('UP')}
                    >
                        <TrendingUp className="w-6 h-6 mb-2 text-emerald-500" />
                        <span className="font-bold text-sm">Crește</span>
                    </Button>
                    <Button
                        variant="outline"
                        className="h-auto flex-col py-4 hover:bg-red-500/5 hover:text-red-600 hover:border-red-500/50"
                        onClick={() => handlePredict('DOWN')}
                    >
                        <TrendingDown className="w-6 h-6 mb-2 text-red-500" />
                        <span className="font-bold text-sm">Scade</span>
                    </Button>
                </div>
            )}
        </div>
    );
}
