import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Contactează-ne</h1>

            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    <p className="text-xl text-muted-foreground mb-8">
                        Ai întrebări despre platformă, vrei să raportezi o eroare sau ești interesat de un parteneriat? Suntem aici pentru tine.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-lg">
                                <Mail className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold">Email</h3>
                                <p className="text-muted-foreground">hello@romarketcap.ro</p>
                                <p className="text-muted-foreground">support@romarketcap.ro</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-lg">
                                <MapPin className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold">Sediu</h3>
                                <p className="text-muted-foreground">
                                    București, România<br />
                                    Sector 1, Piața Victoriei
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-card border border-border p-8 rounded-xl shadow-sm">
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Nume</label>
                            <input type="text" className="w-full bg-background border border-border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none" placeholder="Numele tău" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input type="email" className="w-full bg-background border border-border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none" placeholder="email@exemplu.ro" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Mesaj</label>
                            <textarea className="w-full bg-background border border-border rounded-lg px-4 py-2 h-32 focus:ring-2 focus:ring-primary focus:outline-none" placeholder="Cum te putem ajuta?"></textarea>
                        </div>
                        <button type="button" className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-lg hover:bg-primary/90 transition-colors">
                            Trimite Mesaj
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
