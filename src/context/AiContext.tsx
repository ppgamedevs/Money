'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Company } from '@/lib/actions';
import { chatWithRoMC } from '@/lib/ai-actions';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface AiContextType {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    messages: Message[];
    addMessage: (content: string, role: 'user' | 'assistant') => void;
    currentContext: Company | null;
    setContext: (company: Company | null) => void;
    askAi: (query: string) => void;
}

const AiContext = createContext<AiContextType | undefined>(undefined);

export function AiProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            role: 'assistant',
            content: 'Salut! Sunt RoMC AI, analistul tău financiar digital. Întreabă-mă orice despre companiile românești sau conceptele financiare de pe site.',
            timestamp: new Date()
        }
    ]);
    const [currentContext, setContext] = useState<Company | null>(null);

    const addMessage = (content: string, role: 'user' | 'assistant') => {
        const msg: Message = {
            id: Math.random().toString(36).substring(7),
            role,
            content,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, msg]);
    };

    const askAi = async (query: string) => {
        if (!isOpen) setIsOpen(true);
        addMessage(query, 'user');

        try {
            // Prepare history for context (last 5 messages to save tokens)
            const history = messages.slice(-5).map(m => ({
                role: m.role,
                content: m.content
            }));

            // Call Server Action
            const response = await chatWithRoMC(query, history, currentContext);
            addMessage(response, 'assistant');
        } catch (e) {
            console.error(e);
            addMessage("Eroare de conexiune la serverul AI.", 'assistant');
        }
    };

    return (
        <AiContext.Provider value={{ isOpen, setIsOpen, messages, addMessage, currentContext, setContext, askAi }}>
            {children}
        </AiContext.Provider>
    );
}

export function useAi() {
    const context = useContext(AiContext);
    if (context === undefined) {
        throw new Error('useAi must be used within an AiProvider');
    }
    return context;
}

