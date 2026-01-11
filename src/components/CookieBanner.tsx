"use strict";
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Cookie } from "lucide-react";

export default function CookieBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem("romc-cookie-consent");
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem("romc-cookie-consent", "accepted");
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem("romc-cookie-consent", "declined");
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 bg-background/95 backdrop-blur border-t border-border shadow-2xl animate-in slide-in-from-bottom duration-500">
            <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-xl hidden md:block">
                        <Cookie className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-1">Respectăm intimitatea ta</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                            Folosim cookie-uri pentru a analiza traficul, a personaliza conținutul și pentru a oferi funcționalități esențiale.
                            Continuând navigarea, îți exprimi acordul asupra <Link href="/legal/privacy" className="text-primary hover:underline font-medium">Politicii de Confidențialitate</Link> și a <Link href="/legal/cookies" className="text-primary hover:underline font-medium">Politicii Cookie</Link>.
                            Respectăm GDPR și drepturile tale.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto min-w-[300px]">
                    <button
                        onClick={handleDecline}
                        className="flex-1 px-4 py-2.5 rounded-lg border border-border bg-card hover:bg-muted text-sm font-medium transition-colors"
                    >
                        Refuză Tot
                    </button>
                    <button
                        onClick={handleAccept}
                        className="flex-1 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-bold shadow-md transition-all active:scale-95"
                    >
                        Acceptă Tot
                    </button>
                </div>
            </div>
        </div>
    );
}
