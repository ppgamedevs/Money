export default function PrivacyPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Politica de Confidențialitate</h1>

            <div className="prose prose-invert max-w-none">
                <p className="lead text-xl text-muted-foreground mb-8">
                    La RoMarketCap, luăm în serios protecția datelor dumneavoastră. Această politică explică ce date colectăm și cum le folosim.
                </p>

                <h3>1. Operatorul de Date</h3>
                <p>
                    Datele sunt operate de RoMarketCap Intelligence SRL, cu sediul în București, România.
                </p>

                <h3>2. Ce Date Colectăm</h3>
                <ul className="list-disc pl-6 mb-4">
                    <li><strong>Date de navigare:</strong> Adresa IP, tipul browserului, paginile vizitate (prin cookie-uri).</li>
                    <li><strong>Date de cont:</strong> Nume, email, funcție (când vă înregistrați).</li>
                    <li><strong>Date profesionale:</strong> Când revendicați o companie, colectăm documente doveditoare.</li>
                </ul>

                <h3>3. Scopul Colectării</h3>
                <p>
                    Utilizăm datele pentru:
                </p>
                <ul className="list-disc pl-6 mb-4">
                    <li>A oferi acces la funcționalitățile platformei.</li>
                    <li>A îmbunătăți algoritmii de scoring și evaluare.</li>
                    <li>A comunica actualizări despre serviciile noastre.</li>
                    <li>A preveni frauda și a asigura securitatea conturilor.</li>
                </ul>

                <h3>4. Partajarea Datelor</h3>
                <p>
                    Nu vindem datele dumneavoastră personale către terți. Putem partaja date agregate (anonimizate) pentru analize de piață.
                </p>

                <h3>5. Drepturile Dumneavoastră</h3>
                <p>
                    Aveți dreptul de acces, rectificare, ștergere ("dreptul de a fi uitat") și portabilitate a datelor. Pentru exercitarea acestor drepturi, ne puteți contacta la privacy@romarketcap.ro.
                </p>
            </div>
        </div>
    );
}
