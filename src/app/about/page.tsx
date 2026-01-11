export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <h1 className="text-4xl font-bold mb-6">Despre RoMarketCap</h1>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
                Misiunea noastră este să democratizăm accesul la informații financiare despre companiile private din România, aducând transparență și analize de nivel instituțional pentru toți.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
                <div className="text-center p-6 bg-card rounded-xl border border-border">
                    <div className="text-4xl font-bold text-primary mb-2">100k+</div>
                    <div className="text-sm text-muted-foreground">Companii Indexate</div>
                </div>
                <div className="text-center p-6 bg-card rounded-xl border border-border">
                    <div className="text-4xl font-bold text-primary mb-2">24h</div>
                    <div className="text-sm text-muted-foreground">Actualizări Zilnice</div>
                </div>
                <div className="text-center p-6 bg-card rounded-xl border border-border">
                    <div className="text-4xl font-bold text-primary mb-2">100%</div>
                    <div className="text-sm text-muted-foreground">Transparență</div>
                </div>
            </div>

            <div className="prose prose-invert max-w-none">
                <h2>O nouă eră a transparenței</h2>
                <p>
                    RoMarketCap s-a născut din nevoia de a avea o imagine clară asupra mediului de afaceri românesc.
                    În timp ce companiile listate la bursă au obligații stricte de raportare, sectorul privat rămâne adesea o "cutie neagră".
                </p>
                <p>
                    Folosind algoritmi avansați și date publice agregate, construim profiluri detaliate, estimări de valoare și scoruri de sănătate financiară (RoMC Score)
                    pentru a ajuta investitorii, partenerii și antreprenorii să ia decizii informate.
                </p>

                <h2>Echipa</h2>
                <p>
                    Suntem o echipă de ingineri software, analiști financiari și experți în date, dedicați construirii celei mai robuste platforme de business intelligence din România.
                </p>
            </div>
        </div>
    );
}
