
'use client';

import { useFormStatus } from 'react-dom';
import { ShieldCheck, Lock, Mail, ArrowRight } from 'lucide-react';
import { loginAction } from './actions';
import Link from 'next/link';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button
            disabled={pending}
            type="submit"
            className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
        >
            {pending ? "Se autentifică..." : "Intră în Cont"}
            {!pending && <ArrowRight className="w-4 h-4" />}
        </button>
    )
}

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/20 px-4">
            <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
                <div className="p-8 text-center border-b border-border bg-muted/10">
                    <Link href="/" className="inline-flex w-16 h-16 bg-primary/10 text-primary rounded-2xl items-center justify-center mx-auto mb-4 hover:bg-primary/20 transition-colors">
                        <ShieldCheck className="w-8 h-8" />
                    </Link>
                    <h1 className="text-2xl font-bold">Autentificare RoMarketCap</h1>
                    <p className="text-muted-foreground mt-2">Accesează contul de investitor sau administrează pagina companiei tale.</p>
                </div>

                <div className="p-8">
                    <form action={loginAction} className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-sm font-medium ml-1">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="nume@exemplu.ro"
                                    className="w-full h-10 pl-10 pr-3 rounded-lg border border-input bg-background focus:ring-1 focus:ring-primary outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-sm font-medium">Parolă</label>
                                <a href="#" className="text-xs text-primary hover:underline">Ai uitat parola?</a>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full h-10 pl-10 pr-3 rounded-lg border border-input bg-background focus:ring-1 focus:ring-primary outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="pt-2">
                            <SubmitButton />
                        </div>

                        <div className="text-center text-xs text-muted-foreground bg-yellow-500/10 text-yellow-600 p-2 rounded border border-yellow-500/20">
                            Demo: <b>admin@romc.ro</b> / <b>admin</b>
                        </div>
                    </form>
                </div>

                <div className="p-4 text-center bg-muted/10 text-xs text-muted-foreground border-t border-border">
                    Nu ai cont? <Link href="/register" className="text-primary hover:underline">Înregistrează-te</Link>
                </div>
            </div>
        </div>
    );
}
