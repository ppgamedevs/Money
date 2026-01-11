
'use client';

import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { toggleWatchlist, getWatchlist } from '@/lib/engagement-actions';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

interface WatchlistButtonProps {
    companySlug: string;
    userId?: string; // Optional for now, usually from session
}

export default function WatchlistButton({ companySlug, userId = "user_demo" }: WatchlistButtonProps) {
    const [isWatching, setIsWatching] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    // const { toast } = useToast(); // If we had toast

    useEffect(() => {
        // Fetch initial state
        getWatchlist(userId).then(list => {
            setIsWatching(list.includes(companySlug));
            setIsLoading(false);
        });
    }, [companySlug, userId]);

    const handleToggle = async () => {
        // Auth Guard
        if (!userId || userId === 'guest' || userId === 'user_demo') { // Assuming 'user_demo' is what we use when not logged in
            // Ideally this would trigger a login modal
            alert("🔒 Această funcție necesită autentificare.\n\nTe rugăm să intri în cont pentru a salva companii.");
            return;
        }

        const newState = !isWatching;
        setIsWatching(newState); // Optimistic

        try {
            const result = await toggleWatchlist(userId, companySlug);
            if (!result.success) {
                setIsWatching(!newState); // Revert
            }
        } catch (e) {
            setIsWatching(!newState); // Revert
        }
    };

    if (isLoading) return <div className="w-10 h-10" />; // Skeleton placeholder

    return (
        <Button
            variant="outline"
            size="sm"
            onClick={handleToggle}
            className={`
                gap-2 transition-all duration-300
                ${isWatching
                    ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/50 hover:bg-yellow-500/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }
            `}
        >
            <Star className={`w-4 h-4 ${isWatching ? 'fill-yellow-500' : ''}`} />
            {isWatching ? 'Urmărești' : 'Urmărește'}
        </Button>
    );
}
