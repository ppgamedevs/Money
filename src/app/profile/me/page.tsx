
import { Suspense } from 'react';
import { getUserStats, getWatchlist, getUserPredictions } from '@/lib/engagement-actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, TrendingUp, Trophy, Target, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

// Mock User ID for MVP
const USER_ID = "user_demo";

export const metadata = {
    title: "Profilul Meu | RoMarketCap",
};

export default async function ProfilePage() {
    const [stats, watchlist, predictions] = await Promise.all([
        getUserStats(USER_ID),
        getWatchlist(USER_ID),
        getUserPredictions(USER_ID)
    ]);

    return (
        <div className="container mx-auto px-4 py-10 max-w-5xl">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-3xl font-bold text-white shadow-xl ring-4 ring-background">
                    JD
                </div>
                <div className="text-center md:text-left">
                    <h1 className="text-3xl font-bold mb-1">John Doe</h1>
                    <div className="flex items-center gap-2 justify-center md:justify-start flex-wrap">
                        <Badge variant="outline" className="px-3 py-1 bg-primary/10 text-primary border-primary/20">
                            {stats.rank}
                        </Badge>
                        <span className="text-sm text-muted-foreground">Membru din {new Date().getFullYear()}</span>
                    </div>
                </div>
                <div className="md:ml-auto flex gap-6 text-center">
                    <div>
                        <div className="text-2xl font-bold">{stats.accuracy}%</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Acuratețe</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold">{stats.predictionsCount}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Predicții</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold">{stats.watchlistCount}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Urmărite</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Col: Badges & Stats */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Trophy className="w-5 h-5 text-yellow-500" />
                                Badges & Trofee
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col items-center p-3 rounded-lg bg-muted/50 border border-border text-center">
                                    <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center mb-2">
                                        <ShieldCheck className="w-5 h-5" />
                                    </div>
                                    <div className="font-bold text-sm">Early Adopter</div>
                                    <div className="text-[10px] text-muted-foreground">Fondator RoMC</div>
                                </div>
                                <div className="flex flex-col items-center p-3 rounded-lg bg-muted/50 border border-border text-center opacity-50 grayscale">
                                    <div className="w-10 h-10 rounded-full bg-purple-500/20 text-purple-500 flex items-center justify-center mb-2">
                                        <Target className="w-5 h-5" />
                                    </div>
                                    <div className="font-bold text-sm">Sniper</div>
                                    <div className="text-[10px] text-muted-foreground">5 Predicții Corecte</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Col: Watchlist & Activity */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Watchlist Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Star className="w-5 h-5 text-yellow-500" />
                                Watchlist
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {watchlist.length === 0 ? (
                                <div className="text-center py-8 text-muted-foreground border-dashed border border-border rounded-lg">
                                    <p>Nu urmărești nicio companie încă.</p>
                                    <Link href="/companies" className="text-primary hover:underline text-sm mt-2 block">
                                        Explorează Piața &rarr;
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {watchlist.map(slug => (
                                        <div key={slug} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded bg-muted flex items-center justify-center font-bold text-xs uppercase">
                                                    {slug.substr(0, 2)}
                                                </div>
                                                <Link href={`/companies/${slug}`} className="font-medium hover:text-primary transition-colors">
                                                    {slug.replace(/-/g, ' ').toUpperCase()}
                                                </Link>
                                            </div>
                                            <Badge variant="outline" className="text-xs">Urmărit</Badge>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Predictions Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <TrendingUp className="w-5 h-5 text-emerald-500" />
                                Predicții Active
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {predictions.length === 0 ? (
                                <div className="text-center py-8 text-muted-foreground border-dashed border border-border rounded-lg">
                                    <p>Nu ai făcut nicio predicție.</p>
                                    <span className="text-xs text-muted-foreground">Mergi la o companie și ghicește trendul!</span>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {predictions.map(pred => (
                                        <div key={pred.id} className="flex items-center justify-between p-4 rounded-lg bg-card border border-border">
                                            <div>
                                                <div className="text-xs text-muted-foreground mb-1">
                                                    {new Date(pred.createdAt).toLocaleDateString('ro-RO')}
                                                </div>
                                                <div className="font-bold flex items-center gap-2">
                                                    {pred.companySlug.replace(/-/g, ' ').toUpperCase()}
                                                    <span className="text-xs font-normal text-muted-foreground">vs RoMC Score</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <Badge className={
                                                    pred.direction === 'UP'
                                                        ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20'
                                                        : 'bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20'
                                                }>
                                                    {pred.direction === 'UP' ? 'VA CREȘTE' : 'VA SCĂDEA'}
                                                </Badge>
                                                <div className="text-[10px] text-muted-foreground mt-1">
                                                    Rezultat: {new Date(pred.targetDate).toLocaleDateString('ro-RO')}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    );
}
