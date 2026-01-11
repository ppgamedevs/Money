import Link from "next/link";
import { ArrowLeft, Building2, Globe, MapPin, Hash, ExternalLink, ShieldCheck, TrendingUp, TrendingDown, Minus, Users, DollarSign } from "lucide-react";
import { notFound } from "next/navigation";
import { getCompanyBySlug } from "@/lib/actions";
import CompanyHighlights from "@/components/CompanyHighlights";
import CompanyLogo from "@/components/CompanyLogo";
import CompanySocialsList from "@/components/CompanySocials";
import CompanyNews from "@/components/CompanyNews";
import { Metadata } from "next";
import ClaimButton from "@/components/ClaimButton";
import IntentSignals from "@/components/IntentSignals";
import { generateAiInsights, generateFinancialHistory } from "@/lib/engine-v2";
import { getCompanyRank } from "@/lib/rankings";
import AiContextSetter from "@/components/AiContextSetter";
import { Badge } from "@/components/ui/badge";
import IdentityBadge from "@/components/IdentityBadge";
import TopBadge from "@/components/TopBadge";
import WatchlistButton from "@/components/WatchlistButton";
import { Button } from "@/components/ui/button";
import FinancialHistoryTable from "@/components/FinancialHistoryTable";
import LeadershipTable from "@/components/LeadershipTable";
import AiAnalyst from "@/components/AiAnalyst";
import AiTooltip from "@/components/AiTooltip";
import FinancialChart from "@/components/FinancialChart";
import CompanyFAQ from "@/components/CompanyFAQ";
import MetricContext from "@/components/MetricContext";
import ActivityFeed from "@/components/ActivityFeed";


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const company = await getCompanyBySlug(slug);

    if (!company) {
        return {
            title: 'Companie Inexistentă | RoMarketCap'
        };
    }

    const symbol = company.currency === 'EUR' ? '€' : 'RON ';
    const valuation = company.marketCap && company.marketCap >= 1000000
        ? `${symbol}${(company.marketCap / 1000000).toFixed(1)} M`
        : `${symbol}${company.marketCap} `;

    return {
        title: `${company.name} - Valoare, Cifră de Afaceri și Date Financiare`,
        description: `Analiză detaliată ${company.name} (CUI ${company.registrationCode}): Evaluare estimată ${valuation}, Scor RoMC ${company.romcScore}, Profit și Cifră de afaceri.`,
        openGraph: {
            title: `${company.name} - Valoare de Piață ${valuation} `,
            description: `Vezi profilul complet al ${company.name} pe RoMarketCap.Scor de stabilitate: ${company.romcScore}/100.`,
            type: 'article',
            publishedTime: company.updatedAt ? new Date(company.updatedAt).toISOString() : new Date().toISOString(),
            authors: ['RoMarketCap Intelligence'],
            images: [
                {
                    url: company.logoUrl || '/og-default.png',
                    width: 800,
                    height: 600,
                    alt: `${company.name} Logo`,
                }
            ],
        },
        twitter: {
            card: 'summary',
            title: `${company.name} pe RoMarketCap`,
            description: `Evaluare estimată: ${valuation}. Vezi scorul de risc și datele financiare.`,
            images: [company.logoUrl || '/og-default.png'],
        }
    };
}



export default async function CompanyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const company = await getCompanyBySlug(slug);

    if (!company) {
        notFound();
    }

    const formatCurrency = (val: number | null | undefined, currency: string = 'RON') => {
        if (!val) return "N/A";
        const symbol = currency === 'EUR' ? '€' : 'RON ';
        if (Math.abs(val) >= 1000000000) return `${symbol}${(val / 1000000000).toFixed(2)}B`;
        if (Math.abs(val) >= 1000000) return `${symbol}${(val / 1000000).toFixed(1)}M`;
        return `${symbol}${val.toLocaleString()}`;
    };

    // Premium Data Generation
    // Prefer real history if available (fetched from ANAF loop)
    // Premium Data Generation
    // Always call the Hybrid Engine (engine-v2) which merges Real Data with Simulation
    // to ensure a full 7-year history for everyone.
    const history = generateFinancialHistory(company);

    const insights = generateAiInsights(company, history);
    const companyCurrency = company.currency || 'RON';

    // 3. Get Rankings
    const ranks = await getCompanyRank(company);


    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: company.name,
        url: `https://romarketcap.ro/companies/${company.slug}`,
        logo: company.logoUrl,
        identifier: company.registrationCode,
        foundingDate: company.foundedYear,
        address: {
            '@type': 'PostalAddress',
            addressLocality: company.city,
            addressCountry: 'RO'
        },
        numberOfEmployees: {
            '@type': 'QuantitativeValue',
            value: company.employees
        },
        description: `Profil financiar și evaluare de piață pentru ${company.name}.`
    }

    return (
        <div className="container mx-auto px-4 py-24 md:py-32">
            <AiContextSetter company={company} />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Link href="/companies" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
                <ArrowLeft className="w-4 h-4 mr-2" /> Înapoi la Director
            </Link>

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
                <div>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-xl bg-white p-1 border border-border flex items-center justify-center overflow-hidden">
                            <CompanyLogo
                                logoUrl={company.logoUrl}
                                name={company.name}
                                className="w-full h-full"
                                variant="detail"
                            />
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-3xl font-bold">{company.name}</h1>
                                {company.isPublic && (
                                    <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                                        BVB: {company.stockSymbol}
                                    </Badge>
                                )}
                                <IdentityBadge cui={company.registrationCode} />
                            </div>

                            {/* Rankings Badges */}
                            <div className="flex items-center gap-2 mt-2 justify-center md:justify-start">
                                <TopBadge type="City" rank={ranks.cityRank} context={company.city || "Oraș"} />
                                <TopBadge type="Industry" rank={ranks.industryRank} context={company.caenCode || "Industrie"} />
                                {ranks.nationalRank <= 100 && <TopBadge type="National" rank={ranks.nationalRank} context="România" />}
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground mt-1">
                                <div className="flex items-center gap-1">
                                    <Building2 className="w-3 h-3" />
                                    <span className="text-sm">{company.city || 'România'}</span>
                                </div>
                                <span className="text-border mx-2">•</span>
                                <div className="flex items-center gap-1">
                                    <Hash className="w-3 h-3" />
                                    <span className="text-sm">CUI: {company.registrationCode}</span>
                                </div>
                                <span className="text-border mx-2">•</span>
                                <span className="text-sm">{company.caenCode}</span>
                            </div>
                        </div>
                    </div>


                    <div className="flex gap-2">
                        <WatchlistButton companySlug={company.slug} />
                    </div>
                </div>

                <div className="flex flex-col items-end gap-2 text-right">
                    {/* Price & Change if Public */}
                    {company.isPublic && company.stockPrice && !isNaN(company.stockPrice) && (
                        <div className="mb-4">
                            <div className="flex items-center gap-2 mb-1 justify-end">
                                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-1 animate-pulse">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Live Data
                                </span>
                            </div>
                            <div className="flex items-end gap-3">
                                <div className="text-4xl font-bold tracking-tight">{company.currency || 'RON'} {company.stockPrice.toFixed(2)}</div>
                                <div className={`text-lg font-medium mb-1 px-2 py-0.5 rounded flex items-center gap-1
                                    ${(company.dayChangePercent || 0) > 0 ? "bg-emerald-500/10 text-emerald-600" :
                                        (company.dayChangePercent || 0) < 0 ? "bg-rose-500/10 text-rose-600" : "bg-muted text-muted-foreground"}`}>
                                    {(company.dayChangePercent || 0) > 0 ? <TrendingUp className="w-4 h-4" /> :
                                        (company.dayChangePercent || 0) < 0 ? <TrendingDown className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                                    {Math.abs(company.dayChangePercent || 0)}% (24h)
                                </div>
                            </div>
                        </div>
                    )}

                    <p className="max-w-2xl text-muted-foreground">
                        Companie lider pe piața din România, identificată prin codul de înregistrare {company.registrationCode}.
                        {company.caenCode ? `Activează sub codul CAEN ${company.caenCode}.` : ''}
                    </p>
                    <CompanySocialsList socials={company.socials} website={company.website} className="mt-4" />
                </div>

                <div className="flex flex-col items-end gap-2 text-right">
                    {/* Price & Change if Public */}
                    {company.isPublic && company.stockPrice && !isNaN(company.stockPrice) && (
                        <div className="mb-4">
                            <div className="flex items-center gap-2 mb-1 justify-end">
                                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-1 animate-pulse">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Live Data
                                </span>
                            </div>
                            <div className="flex items-end gap-3">
                                <div className="text-4xl font-bold tracking-tight">{company.currency || 'RON'} {company.stockPrice.toFixed(2)}</div>
                                <div className={`text-lg font-medium mb-1 px-2 py-0.5 rounded flex items-center gap-1
                                    ${(company.dayChangePercent || 0) > 0 ? "bg-emerald-500/10 text-emerald-600" :
                                        (company.dayChangePercent || 0) < 0 ? "bg-rose-500/10 text-rose-600" : "bg-muted text-muted-foreground"}`}>
                                    {(company.dayChangePercent || 0) > 0 ? <TrendingUp className="w-4 h-4" /> :
                                        (company.dayChangePercent || 0) < 0 ? <TrendingDown className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                                    {Math.abs(company.dayChangePercent || 0)}% (24h)
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="bg-card border border-border rounded-xl p-4 shadow-sm min-w-[200px]">
                        <div className="text-sm text-muted-foreground mb-1">Scor RoMC</div>
                        <div className="text-4xl font-bold text-primary">{company.romcScore ?? 'N/A'}<span className="text-lg text-muted-foreground font-normal">/100</span></div>
                        <div className={`text-xs font-medium mt-1 flex items-center justify-end gap-1 ${(company.romcScore || 0) > 80 ? 'text-emerald-500' : 'text-yellow-500'}`}>
                            <ShieldCheck className="w-3 h-3" /> {(company.romcScore || 0) > 80 ? 'Risc Foarte Scăzut' : 'Risc Moderat'}
                        </div>
                        <MetricContext metricLabel="Scor RoMC" currentValue={company.romcScore || 50} />
                    </div>

                    <div className="w-full min-w-[200px] space-y-2">
                        <ClaimButton companyName={company.name} />
                    </div>

                    {/* Intent Signals */}
                    <div className="w-full min-w-[200px] mt-4 text-left">
                        <IntentSignals companySlug={company.slug} />
                    </div>

                    {/* Activity Feed - Phase 10 */}
                    <div className="w-full min-w-[200px] mt-4">
                        <ActivityFeed context={company.city || "România"} />
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="p-6 rounded-xl border border-border bg-card relative overflow-hidden">
                    <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-sm font-medium">
                            <AiTooltip prompt={`Explică ce înseamnă Market Cap pentru ${company.name}`} description="Valoarea totală de piață">
                                Valoare Piață (Market Cap)
                            </AiTooltip>
                        </span>
                    </div>
                    <div className="text-2xl font-bold text-foreground">
                        {formatCurrency(company.marketCap, companyCurrency)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                        {company.isPublic ? "Valoare Bursieră Actuală" : "Evaluare Estimată (Multiplu Industrie)"}
                    </div>
                    {/* Background decoration */}
                    <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
                </div>

                <div className="p-6 rounded-xl border border-border bg-card">
                    <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-sm font-medium">
                            <AiTooltip prompt={`Analizează cifra de afaceri a ${company.name}`} description="Total venituri operaționale">
                                Cifră de Afaceri
                            </AiTooltip>
                        </span>
                    </div>
                    <div className="text-2xl font-bold">{formatCurrency(company.latestRevenue, companyCurrency)}</div>
                    <div className={`text-xs mt-2 text-muted-foreground`}>
                        Ultimul an fiscal raportat
                    </div>
                </div>

                <div className="p-6 rounded-xl border border-border bg-card">
                    <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span className="text-sm font-medium">Angajați</span>
                    </div>
                    <div className="text-2xl font-bold">{company.employees?.toLocaleString() ?? 'N/A'}</div>
                    <div className="text-xs text-muted-foreground mt-2">Personal activ înregistrat</div>
                </div>
            </div>

            {/* Premium Section: Replacing Locked Data */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
                {/* Main Financial Table - Takes 2/3 width */}
                <div className="md:col-span-2 space-y-6">
                    <FinancialChart history={history} currency={companyCurrency} />

                    <div className="flex items-center justify-between mt-8">
                        <h2 className="text-2xl font-bold">Istoric Financiar & Performanță</h2>
                        <span className="bg-primary/10 text-primary border border-primary/20 text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">
                            Rapoarte Pro
                        </span>
                    </div>

                    <FinancialHistoryTable history={history} currency={companyCurrency} />

                    {/* Leadership & Shareholders - Phase 9 */}
                    <LeadershipTable companySlug={company.slug} />
                </div>

                {/* AI Analyst - Takes 1/3 width */}
                <div className="md:col-span-1">
                    <AiAnalyst insights={insights} companyName={company.name} />
                </div>
            </div>

            {/* Financial Highlights (New Section) */}
            <CompanyHighlights highlights={company.highlights} />

            {/* News Section */}
            <div className="mt-12">
                <CompanyNews companyName={company.name} />
            </div>

            {/* Pro Plan Upsell - Now at the bottom as a gentle reminder instead of a blocker */}
            <div className="mt-16 p-8 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 to-transparent text-center">
                <h3 className="text-xl font-bold mb-2">Vrei acces la API și Export Excel?</h3>
                <p className="text-muted-foreground mb-6">Descarcă rapoartele complete pentru {company.name} și alte 100,000+ companii.</p>
                <Link href="/pricing" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors inline-block shadow-lg">
                    Vezi Planurile Pro
                </Link>
            </div>

            {/* SEO: FAQ Section */}
            <CompanyFAQ company={company} />

            {/* SEO: Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Corporation",
                        "name": company.name,
                        "url": `https://romarketcap.ro/companies/${company.slug}`,
                        "logo": company.logoUrl,
                        "tickerSymbol": company.stockSymbol || undefined,
                        "foundingDate": company.foundedYear,
                        "address": {
                            "@type": "PostalAddress",
                            "addressLocality": company.city || "Romania",
                            "addressCountry": "RO"
                        },
                        "identifier": {
                            "@type": "PropertyValue",
                            "propertyID": "CUI",
                            "value": company.registrationCode
                        },
                        "revenue": {
                            "@type": "MonetaryAmount",
                            "currency": company.currency || "RON",
                            "value": company.latestRevenue
                        },
                        "numberOfEmployees": {
                            "@type": "QuantitativeValue",
                            "value": company.employees
                        },
                        "sameAs": [
                            company.website,
                            company.socials?.linkedin,
                            company.socials?.facebook,
                            company.socials?.twitter
                        ].filter(Boolean)
                    })
                }}
            />
        </div>
    );
}
