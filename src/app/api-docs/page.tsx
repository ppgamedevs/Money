import { Code, BookOpen, Terminal, Key, Shield } from "lucide-react";

export default function ApiDocsPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-5xl">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold mb-4">RoMarketCap API</h1>
                <p className="text-xl text-muted-foreground">
                    Accesează programatic cea mai mare bază de date cu companii private din România.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors">
                        Obține Cheie API
                    </button>
                    <button className="border border-border bg-card px-6 py-2.5 rounded-lg font-bold hover:bg-muted transition-colors">
                        Vezi Status Sistem
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
                <div className="bg-card border border-border p-6 rounded-xl">
                    <Terminal className="w-8 h-8 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2">RESTful API</h3>
                    <p className="text-muted-foreground text-sm">Design standard, răspunsuri JSON, compatibil cu orice limbaj de programare.</p>
                </div>
                <div className="bg-card border border-border p-6 rounded-xl">
                    <Key className="w-8 h-8 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2">Autentificare Simplă</h3>
                    <p className="text-muted-foreground text-sm">Folosește Bearer Token pentru a accesa datele în siguranță.</p>
                </div>
                <div className="bg-card border border-border p-6 rounded-xl">
                    <Shield className="w-8 h-8 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2">Rate Limits</h3>
                    <p className="text-muted-foreground text-sm">Până la 1000 request-uri/minut pentru planurile Enterprise.</p>
                </div>
            </div>

            <div className="prose prose-invert max-w-none bg-card border border-border rounded-xl p-8">
                <h2>Documentație Endpoints</h2>

                <div className="not-prose space-y-8 mt-8">
                    {/* Endpoint 1 */}
                    <div className="border border-border rounded-lg overflow-hidden">
                        <div className="bg-muted px-4 py-3 flex items-center gap-3 border-b border-border">
                            <span className="bg-blue-500/10 text-blue-500 px-2 py-1 rounded text-xs font-bold font-mono">GET</span>
                            <code className="text-sm font-mono">/v1/companies/{`{cui}`}</code>
                        </div>
                        <div className="p-4 bg-background">
                            <p className="text-sm text-muted-foreground mb-4">Returnează datele complete despre o companie, inclusiv scorul RoMC și evaluarea.</p>

                            <h4 className="text-xs font-bold uppercase text-muted-foreground mb-2">Exemplu Răspuns</h4>
                            <pre className="bg-black/50 p-4 rounded-lg overflow-x-auto text-xs font-mono text-muted-foreground">
                                {`{
  "cui": "12345678",
  "name": "EXEMPLU SRL",
  "metrics": {
    "revenue": 15000000,
    "profit": 2500000,
    "employees": 45
  },
  "romc_score": 88,
  "valuation": {
    "currency": "RON",
    "min": 45000000,
    "max": 52000000
  }
}`}
                            </pre>
                        </div>
                    </div>

                    {/* Endpoint 2 */}
                    <div className="border border-border rounded-lg overflow-hidden">
                        <div className="bg-muted px-4 py-3 flex items-center gap-3 border-b border-border">
                            <span className="bg-blue-500/10 text-blue-500 px-2 py-1 rounded text-xs font-bold font-mono">GET</span>
                            <code className="text-sm font-mono">/v1/search</code>
                        </div>
                        <div className="p-4 bg-background">
                            <p className="text-sm text-muted-foreground mb-4">Caută companii după nume, CUI sau oraș. Suportă paginare.</p>

                            <h4 className="text-xs font-bold uppercase text-muted-foreground mb-2">Parametri Query</h4>
                            <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                                <div className="font-mono text-primary">q</div>
                                <div className="text-muted-foreground">Termenul de căutare (ex: "construcții")</div>
                                <div className="font-mono text-primary">limit</div>
                                <div className="text-muted-foreground">Număr rezultate (default: 20)</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
