'use client';

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
    const searchParams = useSearchParams();

    const createPageURL = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', pageNumber.toString());
        return `?${params.toString()}`;
    };

    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-center gap-2 mt-8">
            {/* Previous Button */}
            <Link
                href={currentPage > 1 ? createPageURL(currentPage - 1) : '#'}
                className={`p-2 rounded-lg border border-border flex items-center justify-center transition-colors
          ${currentPage <= 1
                        ? "text-muted-foreground/50 pointer-events-none bg-muted/20"
                        : "hover:bg-muted text-foreground"
                    }`}
                aria-disabled={currentPage <= 1}
            >
                <ChevronLeft className="w-5 h-5" />
            </Link>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
                {(() => {
                    const maxVisible = 5;
                    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
                    let end = Math.min(totalPages, start + maxVisible - 1);

                    if (end === totalPages) {
                        start = Math.max(1, end - maxVisible + 1);
                    }

                    const pages = [];
                    for (let i = start; i <= end; i++) {
                        pages.push(i);
                    }

                    return pages.map((p) => (
                        <Link
                            key={p}
                            href={createPageURL(p)}
                            className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-colors
                ${currentPage === p
                                    ? "bg-primary text-primary-foreground"
                                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            {p}
                        </Link>
                    ));
                })()}
            </div>

            {/* Next Button */}
            <Link
                href={currentPage < totalPages ? createPageURL(currentPage + 1) : '#'}
                className={`p-2 rounded-lg border border-border flex items-center justify-center transition-colors
          ${currentPage >= totalPages
                        ? "text-muted-foreground/50 pointer-events-none bg-muted/20"
                        : "hover:bg-muted text-foreground"
                    }`}
                aria-disabled={currentPage >= totalPages}
            >
                <ChevronRight className="w-5 h-5" />
            </Link>
        </div>
    );
}
