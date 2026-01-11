'use client';

import { useState } from 'react';
import { FeatureFlags, toggleFeature } from '@/lib/features';
import { Loader2, Power, RefreshCw, Save } from 'lucide-react';

export default function AdminControls({ initialFlags }: { initialFlags: FeatureFlags }) {
    const [flags, setFlags] = useState(initialFlags);
    const [loading, setLoading] = useState<string | null>(null);

    const handleToggle = async (key: keyof FeatureFlags) => {
        setLoading(key);
        try {
            const newValue = !flags[key];
            const updated = await toggleFeature(key, newValue);
            setFlags(updated);
        } catch (error) {
            console.error("Failed to toggle", error);
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold flex items-center gap-2">
                        <Power className="w-4 h-4 text-primary" />
                        Surse de Date
                    </h3>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div>
                            <div className="font-medium text-sm">EODHD API (Live BVB)</div>
                            <div className="text-xs text-muted-foreground">Date reale bursă (vs Simulare)</div>
                        </div>
                        <button
                            onClick={() => handleToggle('useEodhdApi')}
                            disabled={!!loading}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${flags.useEodhdApi ? 'bg-emerald-500' : 'bg-input'
                                }`}
                        >
                            <span
                                className={`${flags.useEodhdApi ? 'translate-x-6' : 'translate-x-1'
                                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                            />
                        </button>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div>
                            <div className="font-medium text-sm">Termene.ro API</div>
                            <div className="text-xs text-muted-foreground">Date juridice & financiare secundare</div>
                        </div>
                        <button
                            onClick={() => handleToggle('useTermeneApi')}
                            disabled={!!loading}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${flags.useTermeneApi ? 'bg-emerald-500' : 'bg-input'
                                }`}
                        >
                            <span
                                className={`${flags.useTermeneApi ? 'translate-x-6' : 'translate-x-1'
                                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                            />
                        </button>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg opacity-50 cursor-not-allowed">
                        <div>
                            <div className="font-medium text-sm">ANAF API (Oficial)</div>
                            <div className="text-xs text-muted-foreground">Sursa primară (Anual) - WIP</div>
                        </div>
                        <div className="h-6 w-11 bg-input rounded-full relative">
                            <span className="absolute left-1 top-1 h-4 w-4 bg-white/50 rounded-full"></span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold flex items-center gap-2">
                        <Save className="w-4 h-4 text-rose-500" />
                        Sistem
                    </h3>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div>
                            <div className="font-medium text-sm text-rose-600">Maintenance Mode</div>
                            <div className="text-xs text-muted-foreground">Oprește accesul public</div>
                        </div>
                        <button
                            onClick={() => handleToggle('maintenanceMode')}
                            disabled={!!loading}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 ${flags.maintenanceMode ? 'bg-rose-500' : 'bg-input'
                                }`}
                        >
                            <span
                                className={`${flags.maintenanceMode ? 'translate-x-6' : 'translate-x-1'
                                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                            />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
