import { getCompanyNews } from "@/lib/news";

import { ExternalLink, Newspaper } from "lucide-react";
import Link from "next/link";

interface Props {
    companyName: string;
}

export default async function CompanyNews({ companyName }: Props) {
    const news = await getCompanyNews(companyName);

    if (news.length === 0) return null;

    return (
        <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-muted-foreground" />
                Știri Recente
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
                {news.map((item, i) => (
                    <Link
                        key={i}
                        href={item.link}
                        target="_blank"
                        className="block p-4 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors group"
                    >
                        <div className="flex flex-col h-full justify-between">
                            <div>
                                <div className="text-xs text-muted-foreground mb-2 flex items-center justify-between">
                                    <span className="font-semibold text-primary">{item.source}</span>
                                    <span>{new Date(item.pubDate).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' })}</span>
                                </div>
                                <h4 className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-2">
                                    {item.title}
                                </h4>
                            </div>
                            <div className="mt-4 flex items-center text-xs text-muted-foreground group-hover:text-primary transition-colors">
                                Citește mai mult <ExternalLink className="w-3 h-3 ml-1" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
