import { auth, signIn, signOut } from "@/auth";
import { getFeatureFlags } from "@/lib/features";
import AdminControls from "@/components/AdminControls";
import { ShieldAlert, LogOut, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AdminPage() {
    const session = await auth();
    const flags = await getFeatureFlags();

    if (!session?.user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="max-w-md w-full p-8 border border-border rounded-xl bg-card text-center">
                    <ShieldAlert className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h1 className="text-2xl font-bold mb-2">Restricted Area</h1>
                    <p className="text-muted-foreground mb-6">
                        Această zonă este rezervată administratorilor RoMarketCap.
                    </p>
                    <form
                        action={async () => {
                            "use server";
                            await signIn("google");
                        }}
                    >
                        <button type="submit" className="bg-primary text-primary-foreground font-bold py-2 px-6 rounded-lg hover:bg-primary/90 transition">
                            Autentificare Admin
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    if (session.user.email !== 'ppgamedevs@gmail.com') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="max-w-md w-full p-8 border border-rose-200 bg-rose-50 rounded-xl text-center">
                    <ShieldAlert className="w-12 h-12 text-rose-600 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-rose-700 mb-2">Acces Interzis</h1>
                    <p className="text-rose-600/80 mb-6">
                        Contul <strong>{session.user.email}</strong> nu are drepturi de administrare.
                    </p>
                    <form
                        action={async () => {
                            "use server";
                            await signOut();
                        }}
                    >
                        <button type="submit" className="text-sm underline text-rose-700 hover:text-rose-900">
                            Deconectare
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <nav className="border-b border-border bg-card">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-lg">
                        <LayoutDashboard className="w-5 h-5 text-primary" />
                        Admin Console
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-sm text-muted-foreground">
                            {session.user.email}
                        </div>
                        <form
                            action={async () => {
                                "use server";
                                await signOut();
                            }}
                        >
                            <button className="p-2 hover:bg-muted rounded-full">
                                <LogOut className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-4 py-12">
                <div className="mb-12">
                    <h1 className="text-3xl font-bold mb-2">Control Panel</h1>
                    <p className="text-muted-foreground">Gestionează sursele de date și configurările sistemului.</p>
                </div>

                <AdminControls initialFlags={flags} />
            </main>
        </div>
    );
}
