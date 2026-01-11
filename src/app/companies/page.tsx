import Link from "next/link";
import { getCompanies } from "@/lib/actions";
import SearchFilters from "@/components/SearchFilters";
import CompanyTable from "@/components/CompanyTable";
import Pagination from "@/components/Pagination";

export const dynamic = 'force-dynamic';

interface PageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CompaniesPage({ searchParams }: PageProps) {
    const params = await searchParams;
    const query = typeof params.q === 'string' ? params.q : undefined;
    const type = typeof params.type === 'string' ? params.type : undefined;
    const page = typeof params.page === 'string' ? parseInt(params.page) : 1;

    const data = await getCompanies(query, type, page, 50);

    return (
        <div className="container mx-auto px-4 py-24 md:py-32">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Market Explore</h1>
                    <p className="text-muted-foreground">Discover and analyze the top performing companies in Romania.</p>
                </div>
            </div>

            {/* Search Bar - abstracted to Client Component */}
            <SearchFilters />

            {/* Table/List View */}
            <CompanyTable companies={data.companies} />

            <Pagination currentPage={data.currentPage} totalPages={data.totalPages} />

            <div className="mt-6 flex justify-center">
                <p className="text-sm text-muted-foreground">Showing {data.companies.length} of {data.totalCount} companies</p>
            </div>
        </div>
    );
}
