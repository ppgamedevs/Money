import Link from "next/link";
import { ShieldCheck, Lock, FileText, UserCheck } from "lucide-react";

export default function GdprPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-primary" />
                Conformitate GDPR
            </h1>

            <div className="prose prose-invert max-w-none">
                <p className="lead text-xl text-muted-foreground mb-12">
                    RoMarketCap se angajează să respecte integral Regulamentul General privind Protecția Datelor (GDPR) al Uniunii Europene.
                </p>

                <div className="grid md:grid-cols-2 gap-8 not-prose mb-12">
                    <div className="bg-card p-6 rounded-xl border border-border">
                        <Lock className="w-8 h-8 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">Securitate prin Design</h3>
                        <p className="text-muted-foreground">
                            Datele utilizatorilor sunt criptate atât în tranzit cât și în repaus. Utilizăm cele mai bune practici de securitate pentru a preveni accesul neautorizat.
                        </p>
                    </div>
                    <div className="bg-card p-6 rounded-xl border border-border">
                        <FileText className="w-8 h-8 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">Transparență Totală</h3>
                        <p className="text-muted-foreground">
                            Vă informăm clar despre cum și de ce colectăm datele. Politicile noastre sunt scrise într-un limbaj simplu, nu juridic complicat.
                        </p>
                    </div>
                    <div className="bg-card p-6 rounded-xl border border-border">
                        <UserCheck className="w-8 h-8 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">Controlul Utilizatorului</h3>
                        <p className="text-muted-foreground">
                            Aveți control complet asupra datelor dumneavoastră. Puteți solicita oricând exportul sau ștergerea acestora.
                        </p>
                    </div>
                </div>

                <h3>Resurse Legale</h3>
                <ul className="space-y-2">
                    <li><Link href="/legal/privacy" className="text-primary hover:underline">Politica de Confidențialitate</Link></li>
                    <li><Link href="/legal/terms" className="text-primary hover:underline">Termeni și Condiții</Link></li>
                    <li><Link href="/legal/cookies" className="text-primary hover:underline">Politica Cookie</Link></li>
                </ul>

                <h3 className="mt-8">Responsabil cu Protecția Datelor (DPO)</h3>
                <p>
                    Pentru orice întrebări legate de GDPR, puteți contacta responsabilul nostru la: <br />
                    <strong>Email:</strong> dpo@romarketcap.ro <br />
                    <strong>Adresă:</strong> Str. Exemplu nr. 1, București, România
                </p>
            </div>
        </div>
    );
}
