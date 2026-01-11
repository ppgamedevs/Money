'use client';

import { useAi } from "@/context/AiContext";
import { Sparkles } from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

interface AiTooltipProps {
    prompt: string;
    children?: React.ReactNode;
    context?: string;
    description?: string; // Short text to show immediately
}

export default function AiTooltip({ prompt, children, context, description }: AiTooltipProps) {
    const { askAi, setIsOpen } = useAi();

    const handleAsk = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        setIsOpen(true);
        askAi(prompt);
    };

    return (
        <TooltipProvider delayDuration={300}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <span className="inline-flex items-center gap-1 cursor-help group">
                        {children}
                        <Sparkles className="w-3 h-3 text-yellow-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs bg-card border border-border text-foreground shadow-xl p-3">
                    <div className="space-y-2">
                        {description && (
                            <p className="text-xs text-muted-foreground">{description}</p>
                        )}
                        <div className="pt-2 border-t border-border mt-2">
                            <button
                                onClick={handleAsk}
                                className="w-full flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold py-1.5 px-3 rounded transition-colors"
                            >
                                <Sparkles className="w-3 h-3" />
                                Întreabă AI
                            </button>
                        </div>
                    </div>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}
