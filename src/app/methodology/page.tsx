
import { Metadata } from "next";
import {
    Calculator,
    Database,
    ShieldCheck,
    TrendingUp,
    Building2,
    FileText,
    Scale,
    AlertCircle,
    CheckCircle2
} from "lucide-react";

export const metadata: Metadata = {
    title: "Metodologia RoMarketCap | Transparență și Știința Datelor",
    description: "Află cum calculăm Scorul RoMC și Evaluarea de Piață pentru companiile românești. Transparență totală în algoritmii noștri.",
};

export default function MethodologyPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="relative border-b border-border/50 bg-gradient-to-b from-background to-muted/20">
                <div className="container mx-auto px-4 py-20 text-center max-w-4xl">
                    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-6 animate-in fade-in slide-in-from-bottom-4">
                        <Scale className="w-3 h-3 mr-2" />
                        Știința din spatele datelor
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-500">
                        Cum Calculăm <br className="hidden md:block" />
                        <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-purple-400 text-transparent bg-clip-text">Valoarea Adevărată</span>
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
                        Nu folosim "păreri". Folosim algoritmi transparenți, date oficiale de la ANAF și modele de evaluare bazate pe multipli de piață.
                    </p>
                </div>

                {/* Background Decoration */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16 space-y-20 max-w-6xl">

                {/* 1. RoMC Score Section */}
                <section>
                    <div className="flex flex-col md:flex-row items-start gap-8 md:gap-16">
                        <div className="md:w-1/3 sticky top-24">
                            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <ShieldCheck className="w-8 h-8 text-primary" />
                                </div>
                                Scorul RoMC
                            </h2>
                            <p className="text-muted-foreground mb-6 text-lg">
                                Un indice compus (0-100) care măsoară sănătatea financiară și stabilitatea unei companii.
                            </p>
                            <div className="p-4 bg-muted/30 border border-border rounded-xl">
                                <div className="text-sm font-semibold mb-2">Nu este un rating de credit.</div>
                                <p className="text-xs text-muted-foreground">
                                    Scorul RoMC este un indicator de "investability" și stabilitate operațională, nu o garanție a solvabilității viitoare.
                                </p>
                            </div>
                        </div>

                        <div className="md:w-2/3 grid gap-6">
                            {/* Card 1 */}
                            <div className="bg-card border border-border p-6 rounded-2xl flex gap-5 hover:border-primary/50 transition-colors group">
                                <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                    <span className="text-xl font-bold text-blue-500">30%</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                                        Calitatea Datelor
                                        <Database className="w-4 h-4 text-muted-foreground" />
                                    </h3>
                                    <ul className="space-y-2">
                                        {[
                                            "Consistența raportărilor la ANAF",
                                            "Transparența acționariatului",
                                            "Vechimea datelor (raportări recente)"
                                        ].map(item => (
                                            <li key={item} className="flex items-start text-sm text-muted-foreground">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-card border border-border p-6 rounded-2xl flex gap-5 hover:border-primary/50 transition-colors group">
                                <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                    <span className="text-xl font-bold text-emerald-500">40%</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                                        Sănătate Financiară
                                        <TrendingUp className="w-4 h-4 text-muted-foreground" />
                                    </h3>
                                    <ul className="space-y-2">
                                        {[
                                            "Marja de Profitabilitate Netă",
                                            "Creșterea Cifrei de Afaceri (YoY)",
                                            "Randamentul angajaților (Venit/Angajat)"
                                        ].map(item => (
                                            <li key={item} className="flex items-start text-sm text-muted-foreground">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Card 3 */}
                            <div className="bg-card border border-border p-6 rounded-2xl flex gap-5 hover:border-primary/50 transition-colors group">
                                <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                    <span className="text-xl font-bold text-purple-500">30%</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                                        Stabilitate & Risc
                                        <Building2 className="w-4 h-4 text-muted-foreground" />
                                    </h3>
                                    <ul className="space-y-2">
                                        {[
                                            "Vechimea companiei în piață",
                                            "Gradul de îndatorare (Datorii/Active)",
                                            "Continuitatea profitului în ultimii 3 ani"
                                        ].map(item => (
                                            <li key={item} className="flex items-start text-sm text-muted-foreground">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="h-px bg-border/50 w-full" />

                {/* 2. Valuation Model */}
                <section>
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium mb-4">
                            <Calculator className="w-3 h-3 mr-2" />
                            Algoritmul de Evaluare
                        </div>
                        <h2 className="text-3xl font-bold mb-4">Market Cap Estimativ</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Pentru companiile private, calculăm o valoare teoretică de piață folosind metoda <span className="text-foreground font-semibold">Multiplilor de Industrie</span>.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line (Mobile hidden) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-emerald-500/20 -translate-y-1/2 -z-10 rounded-full"></div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            {/* Step 1 */}
                            <div className="bg-card border border-border p-6 rounded-2xl relative group hover:-translate-y-1 transition-transform duration-300">
                                <div className="absolute -top-4 left-6 bg-background border border-border text-foreground w-8 h-8 flex items-center justify-center rounded-full font-bold shadow-sm z-10">1</div>
                                <div className="mb-4 text-blue-400">
                                    <FileText className="w-10 h-10" />
                                </div>
                                <h4 className="font-bold text-lg mb-2">Input Date</h4>
                                <p className="text-sm text-muted-foreground">
                                    Extragem Cifra de Afaceri și Profitul Net din cele mai recente bilanțuri oficiale ANAF.
                                </p>
                            </div>

                            {/* Step 2 */}
                            <div className="bg-card border border-border p-6 rounded-2xl relative group hover:-translate-y-1 transition-transform duration-300">
                                <div className="absolute -top-4 left-6 bg-background border border-border text-foreground w-8 h-8 flex items-center justify-center rounded-full font-bold shadow-sm z-10">2</div>
                                <div className="mb-4 text-purple-400">
                                    <Building2 className="w-10 h-10" />
                                </div>
                                <h4 className="font-bold text-lg mb-2">Sector CAEN</h4>
                                <p className="text-sm text-muted-foreground">
                                    Identificăm sectorul de activitate. Un startup IT are un multiplu diferit (ex: 4x) față de o firmă de construcții (0.6x).
                                </p>
                            </div>

                            {/* Step 3 */}
                            <div className="bg-card border border-border p-6 rounded-2xl relative group hover:-translate-y-1 transition-transform duration-300">
                                <div className="absolute -top-4 left-6 bg-background border border-border text-foreground w-8 h-8 flex items-center justify-center rounded-full font-bold shadow-sm z-10">3</div>
                                <div className="mb-4 text-yellow-400">
                                    <Scale className="w-10 h-10" />
                                </div>
                                <h4 className="font-bold text-lg mb-2">Ajustare Risc</h4>
                                <p className="text-sm text-muted-foreground">
                                    Aplicăm un discount sau premium (±20%) în funcție de marja de profit și rata de creștere față de media industriei.
                                </p>
                            </div>

                            {/* Step 4 */}
                            <div className="bg-card border border-border p-6 rounded-2xl relative bg-primary/5 border-primary/20 group hover:-translate-y-1 transition-transform duration-300">
                                <div className="absolute -top-4 left-6 bg-primary text-primary-foreground w-8 h-8 flex items-center justify-center rounded-full font-bold shadow-lg z-10">4</div>
                                <div className="mb-4 text-primary">
                                    <CheckCircle2 className="w-10 h-10" />
                                </div>
                                <h4 className="font-bold text-lg mb-2">Valoare Finală</h4>
                                <p className="text-sm text-muted-foreground">
                                    Rezultă un interval de evaluare estimativ (Min - Max) care reflectă valoarea potențială la o vânzare.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="h-px bg-border/50 w-full" />

                {/* 3. Disclaimer and Trust */}
                <section className="bg-muted/30 border border-border rounded-3xl p-8 md:p-12 text-center">
                    <div className="mx-auto max-w-2xl space-y-6">
                        <AlertCircle className="w-12 h-12 text-orange-500 mx-auto" />
                        <h3 className="text-2xl font-bold">Important: Disclaimer Legal</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            RoMarketCap este o platformă de inteligență de piață, nu un consilier financiar.
                            Evaluările noastre sunt <strong>estimări algoritmice automate</strong> bazate pe date istorice.
                            Nu reprezintă o evaluare oficială ANEVAR și nu trebuie folosite ca bază unică pentru decizii de investiții.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 pt-4">
                            <div className="px-4 py-2 bg-background border border-border rounded-full text-xs font-semibold text-muted-foreground">
                                Date ANAF
                            </div>
                            <div className="px-4 py-2 bg-background border border-border rounded-full text-xs font-semibold text-muted-foreground">
                                Date BVB
                            </div>
                            <div className="px-4 py-2 bg-background border border-border rounded-full text-xs font-semibold text-muted-foreground">
                                Algoritmi Proprietari
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
