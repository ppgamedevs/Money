export default function CookiesPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Politica privind Fișierele Cookie</h1>

            <div className="prose prose-invert max-w-none">
                <p className="lead text-xl text-muted-foreground mb-8">
                    Această pagină descrie cum folosim cookie-urile pentru a îmbunătăți experiența utilizatorilor pe RoMarketCap.ro.
                </p>

                <h3>1. Ce sunt cookie-urile?</h3>
                <p>
                    Cookie-urile sunt fișiere text mici stocate pe dispozitivul dumneavoastră când vizitați site-uri web. Ele ajută site-ul să țină minte preferințele dumneavoastră.
                </p>

                <h3>2. Tipuri de cookie-uri folosite</h3>
                <div className="grid gap-6 mt-6">
                    <div className="bg-card p-6 rounded-lg border border-border">
                        <h4 className="font-bold mb-2">Esențiale</h4>
                        <p className="text-sm text-muted-foreground">Necesare pentru funcționarea site-ului (autentificare, securitate).</p>
                    </div>
                    <div className="bg-card p-6 rounded-lg border border-border">
                        <h4 className="font-bold mb-2">Analitice</h4>
                        <p className="text-sm text-muted-foreground">Ne ajută să înțelegem cum folosiți site-ul (Google Analytics, Vercel Analytics) pentru a-l îmbunătăți.</p>
                    </div>
                    <div className="bg-card p-6 rounded-lg border border-border">
                        <h4 className="font-bold mb-2">Funcționale</h4>
                        <p className="text-sm text-muted-foreground">Țin minte setările dumneavoastră (limba, preferințele de afișare).</p>
                    </div>
                </div>

                <h3 className="mt-8">3. Controlul Cookie-urilor</h3>
                <p>
                    Puteți șterge sau bloca cookie-urile din setările browserului dumneavoastră. De asemenea, puteți folosi bannerul nostru de consimțământ pentru a refuza cookie-urile neesențiale.
                </p>
            </div>
        </div>
    );
}
