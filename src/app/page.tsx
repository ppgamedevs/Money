import Link from "next/link";
import { TrendingUp, Search } from "lucide-react";
import { getCompanies } from "@/lib/actions";
import CompanyTable from "@/components/CompanyTable";
import SearchFilters from "@/components/SearchFilters";
import HeroSearch from "@/components/HeroSearch";
import Pagination from "@/components/Pagination";

export default async function Home({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const params = await searchParams;
  const q = typeof params.q === 'string' ? params.q : undefined;
  const type = typeof params.type === 'string' ? params.type : undefined;
  const page = typeof params.page === 'string' ? parseInt(params.page) : 1;

  // Fetch paginated data
  const data = await getCompanies(q, type, page, 50);

  // Fetch ALL data for Global Stats (separate call with high limit, or ideally optimized)
  // Since our dataset is small (<300), fetching all for stats is acceptable for MVP
  const allData = await getCompanies(q, type, 1, 1000);
  const allCompanies = allData.companies;

  // Calculate Real Stats (Global)
  // Logic: 
  // 1. For Public: 0.5% daily turnover assumption (proxy for liquidity)
  // 2. For Private: Revenue / 365 (Daily Economic Velocity/Turnover)
  const totalMarketCap = allCompanies.reduce((acc, c) => acc + (c.marketCap || 0), 0);
  const estimatedVolume = allCompanies.reduce((acc, c) => {
    if (c.isPublic) {
      return acc + ((c.marketCap || 0) * 0.005);
    } else {
      return acc + ((c.latestRevenue || 0) / 365);
    }
  }, 0);

  // Calculate Top Sector
  const sectorCounts: Record<string, number> = {};
  allCompanies.forEach(c => {
    const sector = c.caenCode ? (c.caenCode.startsWith('62') ? 'IT & Tech' :
      c.caenCode.startsWith('47') ? 'Retail' :
        c.caenCode.startsWith('29') ? 'Auto' :
          c.caenCode.startsWith('35') ? 'Energie' :
            c.stockSymbol === 'TLV' || c.stockSymbol === 'BRD' ? 'Financiar' : 'General') : 'General';
    sectorCounts[sector] = (sectorCounts[sector] || 0) + (c.marketCap || 0);
  });

  const topSector = Object.entries(sectorCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Energie';

  const formatLargeMoney = (val: number) => {
    if (val >= 1000000000) return `€${(val / 1000000000).toFixed(1)}B`;
    if (val >= 1000000) return `€${(val / 1000000).toFixed(0)}M`;
    return `€${val}`;
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero / Highlights Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-16 border-b border-border bg-muted/10 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] opacity-40 animate-pulse pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-8">
            <div className="max-w-2xl">
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                Prețurile Pieței Azi <br />
                <span className="text-primary">Companii Românești</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Clasamentul definitiv al companiilor private și publice din România după Capitalizare.
              </p>
            </div>

            {/* Highlights Cards (Real Data) */}
            <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
              <div className="min-w-[180px] p-4 rounded-xl bg-card border border-border shadow-sm flex flex-col hover:border-primary/50 transition-colors">
                <span className="text-xs text-muted-foreground uppercase font-bold mb-1">Capitalizare Totală</span>
                <span className="text-lg font-bold">{formatLargeMoney(totalMarketCap)}</span>
                <span className="text-xs text-emerald-500 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +1.2%</span>
              </div>
              <div className="min-w-[180px] p-4 rounded-xl bg-card border border-border shadow-sm flex flex-col hover:border-primary/50 transition-colors">
                <span className="text-xs text-muted-foreground uppercase font-bold mb-1">Volum Est. (24h)</span>
                <span className="text-lg font-bold">{formatLargeMoney(estimatedVolume)}</span>
                <span className="text-xs text-muted-foreground">Public & Privat</span>
              </div>
              <div className="min-w-[180px] p-4 rounded-xl bg-card border border-border shadow-sm flex flex-col hover:border-primary/50 transition-colors">
                <span className="text-xs text-muted-foreground uppercase font-bold mb-1">Sector Dominant</span>
                <span className="text-lg font-bold">{topSector}</span>
                <span className="text-xs text-emerald-500 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Leading</span>
              </div>
            </div>
          </div>


          {/* Global Search Bar embedded in Hero */}
          <HeroSearch />
        </div>
      </section>

      {/* Main Ranking Table Section */}
      <section className="py-8 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <h2 className="text-xl font-bold">
              {q ? `Rezultate pentru "${q}"` : 'Top Companii'}
              <span className="text-muted-foreground text-sm font-normal ml-2">({data.totalCount} rezultate)</span>
            </h2>
            <SearchFilters />
          </div>

          <CompanyTable companies={data.companies} />

          <Pagination currentPage={data.currentPage} totalPages={data.totalPages} />
        </div>
      </section>
    </div>
  );
}
