
'use client';

import { useState, useEffect } from 'react';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { checkIdentityAction } from '@/lib/client-actions'; // We need a server action wrapper

interface IdentityBadgeProps {
    cui: string;
}

export default function IdentityBadge({ cui }: IdentityBadgeProps) {
    const [status, setStatus] = useState<'loading' | 'verified' | 'unverified'>('loading');
    const [name, setName] = useState<string | null>(null);

    useEffect(() => {
        checkIdentityAction(cui).then(res => {
            if (res && res.found) {
                setStatus('verified');
                setName(res.name);
            } else {
                setStatus('unverified');
            }
        });
    }, [cui]);

    if (status === 'loading') return null; // Don't show skeleton to avoid clutter

    if (status === 'verified') {
        return (
            <div className="flex items-center" title={`Identitate verificată oficial prin ANAF: ${name}`}>
                <div className="flex items-center gap-1.5 bg-blue-600/10 border border-blue-500/30 text-blue-500 px-3 py-1 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all hover:bg-blue-600/20 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                    <ShieldCheck className="w-4 h-4 fill-blue-500" strokeWidth={0} />
                    <span className="text-xs font-bold tracking-wide uppercase">Verificat</span>
                </div>
            </div>
        );
    }

    return null;
}
