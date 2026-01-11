export default function TermsPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Termeni și Condiții de Utilizare</h1>

            <div className="prose prose-invert max-w-none">
                <p className="lead text-xl text-muted-foreground mb-8">
                    Ultima actualizare: {new Date().toLocaleDateString('ro-RO')}
                </p>

                <h3>1. Acceptarea Termenilor</h3>
                <p>
                    Prin accesarea și utilizarea platformei RoMarketCap ("Serviciul"), sunteți de acord cu acești Termeni și Condiții în totalitate.
                    Dacă nu sunteți de acord cu oricare dintre acești termeni, vă rugăm să nu utilizați Serviciul.
                </p>

                <h3>2. Serviciile Oferite</h3>
                <p>
                    RoMarketCap oferă informații financiare, analize și estimări de valoare pentru companiile din România.
                    Informațiile sunt furnizate "ca atare" și au scop pur informativ. Nu constituie sfaturi financiare, de investiții sau juridice.
                </p>

                <h3>3. Declinarea Răspunderii (Disclaimer)</h3>
                <p>
                    <strong>RoMarketCap NU este un consilier financiar.</strong> Scorurile RoMC și intervalele de evaluare sunt estimări bazate pe algoritmi publici și seturi de date.
                    Nu garantăm acuratețea, integralitatea sau actualitatea datelor. Orice decizie de investiție luată pe baza informațiilor de pe acest site este pe propriul dumneavoastră risc.
                </p>

                <h3>4. Proprietate Intelectuală</h3>
                <p>
                    Conținutul, logo-urile, algoritmii și baza de date RoMarketCap sunt protejate de drepturi de autor.
                    Nu aveți dreptul să reproduceți, să distribuiți sau să creați lucrări derivate fără permisiunea noastră scrisă.
                </p>

                <h3>5. Conturi de Utilizator</h3>
                <p>
                    Vă obligați să furnizați informații reale la crearea contului. Suntem îndreptățiți să suspendăm conturile care încalcă termenii sau furnizează date false.
                </p>

                <h3>6. Modificări</h3>
                <p>
                    Ne rezervăm dreptul de a modifica acești termeni în orice moment. Continuarea utilizării site-ului după modificări constituie acceptarea acestora.
                </p>
            </div>
        </div>
    );
}
