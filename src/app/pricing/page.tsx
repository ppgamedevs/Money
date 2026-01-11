import { Check } from "lucide-react";

export default function PricingPage() {
    return (
        <div className="container mx-auto px-4 py-24 md:py-32 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Planuri și Prețuri</h1>
            <p className="text-muted-foreground mb-12 text-lg">Alege planul potrivit pentru nevoile tale de analiză financiară.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Free */}
                <div className="p-8 rounded-2xl border border-border bg-card flex flex-col">
                    <h3 className="text-xl font-bold mb-2">Starter</h3>
                    <div className="text-3xl font-bold mb-6">Gratuit</div>
                    <ul className="text-left space-y-3 mb-8 flex-1 text-sm text-muted-foreground">
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Căutare Companii (Limitat)</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Date Financiare de Bază</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Top 10 Clasamente</li>
                    </ul>
                    <button className="w-full py-2.5 rounded-lg border border-primary text-primary hover:bg-primary/10 transition-colors font-medium">
                        Începe Acum
                    </button>
                </div>

                {/* Pro */}
                <div className="p-8 rounded-2xl border border-primary bg-primary/5 flex flex-col relative transform scale-105 shadow-2xl">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold tracking-wider">POPULAR</div>
                    <h3 className="text-xl font-bold mb-2">Professional</h3>
                    <div className="text-3xl font-bold mb-1">49 RON<span className="text-sm font-normal text-muted-foreground">/lună</span></div>
                    <div className="text-xs text-muted-foreground mb-6">facturat anual</div>
                    <ul className="text-left space-y-3 mb-8 flex-1 text-sm">
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Istoric Financiar Complet (5 ani)</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Estimări de Evaluare (Valuation)</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Acces Scor RoMC</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Export PDF/Excel</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Alerte Companii</li>
                    </ul>
                    <button className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-md font-bold">
                        Începe Testarea Gratuită
                    </button>
                    <p className="text-xs text-muted-foreground mt-4">7 zile gratuit, apoi 49 RON/lună</p>
                </div>

                {/* Enterprise */}
                <div className="p-8 rounded-2xl border border-border bg-card flex flex-col">
                    <h3 className="text-xl font-bold mb-2">Enterprise</h3>
                    <div className="text-3xl font-bold mb-6">Personalizat</div>
                    <ul className="text-left space-y-3 mb-8 flex-1 text-sm text-muted-foreground">
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Acces API Nelimitat</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Export Date în Masă</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Manager de Cont Dedicat</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Rapoarte Personalizate</li>
                        <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Integrare CRM</li>
                    </ul>
                    <button className="w-full py-2.5 rounded-lg border border-input bg-muted hover:bg-muted/80 transition-colors font-medium">
                        Contactează Vânzări
                    </button>
                </div>
            </div>

            <div className="mt-20 max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold mb-8">Întrebări Frecvente</h2>
                <div className="space-y-6 text-left">
                    <div className="border border-border rounded-xl p-6 bg-card">
                        <h3 className="font-bold mb-2">Pot anula abonamentul oricând?</h3>
                        <p className="text-muted-foreground text-sm">Da, poți anula abonamentul oricând din setările contului. Accesul va rămâne valabil până la sfârșitul perioadei plătite.</p>
                    </div>
                    <div className="border border-border rounded-xl p-6 bg-card">
                        <h3 className="font-bold mb-2">Oferiți factură fiscală?</h3>
                        <p className="text-muted-foreground text-sm">Absolut. Toate plățile sunt procesate securizat (prin Stripe) și primești automat factură fiscală pe firmă sau persoană fizică.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
