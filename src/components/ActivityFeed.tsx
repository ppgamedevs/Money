"use client";

import { useEffect, useState } from "react";
import { Activity, Eye, FileText, Lock, Star, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ActivityItem {
    id: string;
    action: string;
    location: string;
    time: string;
    icon: any;
    color: string;
}

export default function ActivityFeed({ context = "Global" }: { context?: string }) {
    const [activities, setActivities] = useState<ActivityItem[]>([]);

    useEffect(() => {
        // GENERATE MOCK DATA
        const locations = ["București", "Cluj-Napoca", "Timișoara", "Iași", "Brașov", "Constanța", "Sibiu", "Londra, UK", "München, DE"];
        const actions = [
            { text: "a vizualizat Raportul Financiar", icon: FileText, color: "text-blue-500" },
            { text: "a deblocat Lista Acționari", icon: Lock, color: "text-amber-500" },
            { text: "a adăugat compania în Watchlist", icon: Star, color: "text-yellow-500" },
            { text: "analizează Scorul de Risc", icon: Activity, color: "text-emerald-500" },
            { text: "a accesat Profilul Complet", icon: Eye, color: "text-purple-500" }
        ];

        const generateItem = (i: number): ActivityItem => {
            const act = actions[Math.floor(Math.random() * actions.length)];
            const loc = locations[Math.floor(Math.random() * locations.length)];
            const time = `${Math.floor(Math.random() * 50) + 1}m în urmă`;
            return {
                id: Math.random().toString(),
                action: act.text,
                location: loc,
                time: time,
                icon: act.icon,
                color: act.color
            };
        };

        const initial = Array.from({ length: 5 }).map((_, i) => generateItem(i));
        setActivities(initial);

    }, []);

    return (
        <Card className="border-border/50 bg-card/50">
            <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
                    <Globe className="w-4 h-4" /> Activitate Recentă
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {activities.map((item) => (
                        <div key={item.id} className="flex items-start gap-3 text-sm animate-in fade-in slide-in-from-left-2 duration-500">
                            <div className={`mt-0.5 p-1 rounded-full bg-muted ${item.color.replace('text-', 'bg-')}/10`}>
                                <item.icon className={`w-3 h-3 ${item.color}`} />
                            </div>
                            <div>
                                <p className="leading-snug">
                                    <span className="font-semibold text-foreground">Utilizator din {item.location}</span> {item.action}.
                                </p>
                                <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border/50 text-center">
                    <p className="text-xs text-muted-foreground">
                        Alătură-te celor 1,240+ analiști activi azi.
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
