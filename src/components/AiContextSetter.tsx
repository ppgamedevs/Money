'use client';

import { useEffect } from 'react';
import { useAi } from '@/context/AiContext';
import { Company } from '@/lib/actions';

export default function AiContextSetter({ company }: { company: Company }) {
    const { setContext } = useAi();

    useEffect(() => {
        setContext(company);
        return () => setContext(null); // Clear on unmount
    }, [company, setContext]);

    return null; // Invisible component
}
