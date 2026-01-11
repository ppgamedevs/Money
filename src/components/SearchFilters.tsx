'use client';

import { Search, Filter, X } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function SearchFilters() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const initialSearch = searchParams.get('q') || '';
    const initialType = searchParams.get('type') || 'all';

    const [searchTerm, setSearchTerm] = useState(initialSearch);
    const [type, setType] = useState(initialType);
    const [debouncedSearch] = useDebounce(searchTerm, 500);

    // Simple debounce hook implementation if package is missing
    function useDebounce<T>(value: T, delay: number): [T] {
        const [debouncedValue, setDebouncedValue] = useState(value);
        useEffect(() => {
            const handler = setTimeout(() => {
                setDebouncedValue(value);
            }, delay);
            return () => {
                clearTimeout(handler);
            };
        }, [value, delay]);
        return [debouncedValue];
    }

    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());

        // Update Search
        if (debouncedSearch) {
            params.set('q', debouncedSearch);
        } else {
            params.delete('q');
        }

        // Update Type
        if (type && type !== 'all') {
            params.set('type', type);
        } else {
            params.delete('type');
        }

        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    }, [debouncedSearch, type, router, pathname]); // Intentionally removed searchParams from dep array to avoid loops, though strict mode might complain

    return (
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 mb-8 w-full md:w-auto">
            <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Filtrează companii după nume, CUI sau industrie..."
                    className="w-full h-11 pl-10 pr-4 rounded-lg border border-input bg-card shadow-sm transition-colors focus:ring-1 focus:ring-primary focus:border-primary"
                />
                {searchTerm && (
                    <button
                        onClick={() => setSearchTerm('')}
                        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="h-11 px-4 rounded-lg border border-input bg-card shadow-sm text-sm font-medium focus:ring-1 focus:ring-primary outline-none cursor-pointer"
                >
                    <option value="all">Toate Tipurile</option>
                    <option value="public">Companii Publice (BVB)</option>
                    <option value="private">Companii Private</option>
                </select>
            </div>
        </div>
    );
}
