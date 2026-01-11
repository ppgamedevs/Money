'use client';

import { useState } from 'react';
import { ShieldCheck, UserCheck, X } from 'lucide-react';

export default function ClaimButton({ companyName }: { companyName: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        formData.append('companyName', companyName);

        // Call Server Action
        const { submitClaim } = await import('@/lib/user-actions');
        await submitClaim(formData);

        setSubmitted(true);
        setTimeout(() => {
            // setIsOpen(false); 
        }, 3000);
    };

    if (isOpen) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-card w-full max-w-md rounded-xl border border-border shadow-2xl p-6 relative animate-in zoom-in-95 duration-200">
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {!submitted ? (
                        <>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-primary/10 rounded-full text-primary">
                                    <UserCheck className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">Revendică această pagină</h3>
                                    <p className="text-sm text-muted-foreground">Ești reprezentantul {companyName}?</p>
                                </div>
                            </div>

                            <p className="text-sm text-muted-foreground mb-6">
                                Revendicarea profilului îți oferă acces gratuit la editarea datelor, adăugarea de noutăți și vizualizarea statisticilor de trafic.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Nume Complet</label>
                                    <input required type="text" className="w-full h-10 px-3 rounded-lg border border-input bg-background focus:ring-1 focus:ring-primary outline-none" placeholder="Ion Popescu" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email Profesional</label>
                                    <input required type="email" className="w-full h-10 px-3 rounded-lg border border-input bg-background focus:ring-1 focus:ring-primary outline-none" placeholder="nume@companie.ro" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Funcție</label>
                                    <input required type="text" className="w-full h-10 px-3 rounded-lg border border-input bg-background focus:ring-1 focus:ring-primary outline-none" placeholder="Director General" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Telefon</label>
                                    <input required type="tel" className="w-full h-10 px-3 rounded-lg border border-input bg-background focus:ring-1 focus:ring-primary outline-none" placeholder="07xx xxx xxx" />
                                </div>

                                <button type="submit" className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors mt-2">
                                    Trimite Solicitare
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Solicitare Trimisă!</h3>
                            <p className="text-muted-foreground mb-6">
                                Echipa noastră va verifica informațiile și te va contacta pe email în cel mult 24 de ore lucrătoare.
                            </p>
                            <button onClick={() => setIsOpen(false)} className="bg-muted text-foreground px-6 py-2 rounded-lg font-medium hover:bg-muted/80">
                                Închide
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <button
            onClick={() => setIsOpen(true)}
            className="w-full bg-card border border-border text-foreground hover:bg-muted/50 py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm mt-3"
        >
            <UserCheck className="w-4 h-4" />
            Revendică Profilul
        </button>
    );
}
