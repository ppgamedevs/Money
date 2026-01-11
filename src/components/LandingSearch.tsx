'use client';

import { Search, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function LandingSearch() {
    const router = useRouter();
    const [term, setTerm] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (term.trim()) {
            router.push(`/companies?q=${encodeURIComponent(term)}`);
        } else {
            router.push('/companies');
        }
    };

    return (
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center justify-center gap-4 mb-16 w-full max-w-2xl mx-auto">
            <div className="relative w-full">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <input
                    type="text"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    placeholder="Search by company name or CUI..."
                    className="w-full h-12 rounded-lg border border-input bg-background pl-10 pr-4 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
            </div>
            <button type="submit" className="w-full md:w-auto h-12 px-8 rounded-lg bg-primary text-primary-foreground font-medium shadow-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 whitespace-nowrap">
                Explore Marketing <ArrowRight className="w-4 h-4" />
            </button>
        </form>
    );
}
