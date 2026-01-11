import Link from "next/link";
import { BarChart3, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-auto">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="bg-primary/20 p-2 rounded-lg">
                                <BarChart3 className="w-5 h-5 text-primary" />
                            </div>
                            <span className="text-lg font-bold">RoMarketCap</span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Prima platformă de inteligență financiară și analiză pentru sectorul privat din România.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Platformă</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/companies" className="hover:text-foreground transition-colors">Director Companii</Link></li>
                            <li><Link href="/pricing" className="hover:text-foreground transition-colors">Prețuri & Planuri</Link></li>
                            <li><Link href="/methodology" className="hover:text-foreground transition-colors">Metodologie RoMC</Link></li>
                            <li><Link href="/api-docs" className="hover:text-foreground transition-colors">API Docs</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Companie</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-foreground transition-colors">Despre Noi</Link></li>
                            <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
                            <li><Link href="/careers" className="hover:text-foreground transition-colors">Cariere</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Legal & GDPR</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/legal/terms" className="hover:text-foreground transition-colors">Termeni și Condiții</Link></li>
                            <li><Link href="/legal/privacy" className="hover:text-foreground transition-colors">Politica de Confidențialitate</Link></li>
                            <li><Link href="/legal/cookies" className="hover:text-foreground transition-colors">Politica Cookie</Link></li>
                            <li><Link href="/legal/gdpr" className="hover:text-foreground transition-colors">GDPR</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} RoMarketCap Intelligence SRL. Toate drepturile rezervate.</p>
                    <div className="flex items-center gap-4">
                        <span>București, România</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
