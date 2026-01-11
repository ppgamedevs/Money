import { TrendingUp } from "lucide-react";

interface CompanyHighlight {
    id: string;
    title: string;
    content: string;
}

export default function CompanyHighlights({ highlights }: { highlights?: CompanyHighlight[] }) {
    if (!highlights || highlights.length === 0) return null;

    return (
        <div className="mb-12">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" /> Repere Cheie & Performanță
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {highlights.map((highlight, index) => (
                    <div key={highlight.id || index} className="p-6 rounded-xl bg-card border border-border relative overflow-hidden group hover:border-primary/50 transition-colors">
                        <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors"></div>
                        <h3 className="text-lg font-semibold mb-2 text-foreground flex items-center gap-2">
                            {highlight.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            {highlight.content}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
