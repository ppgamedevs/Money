'use client';

import { useAi } from "@/context/AiContext";
import { Bot, X, Send, Sparkles, MessageSquare } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import ReactMarkdown from 'react-markdown';

export default function RoMcAiWidget() {
    const { isOpen, setIsOpen, messages, askAi, currentContext } = useAi();
    const [input, setInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        askAi(input);
        setInput("");
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground p-4 rounded-full shadow-xl hover:scale-105 transition-transform group animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <Bot className="w-8 h-8" />
                <span className="sr-only">Open AI Chat</span>

                {/* Tooltip on hover */}
                <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-popover text-popover-foreground px-3 py-1.5 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border pointer-events-none">
                    Întreabă RoMC AI
                </span>
            </button>
        );
    }

    return (
        <div className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] bg-card border border-border rounded-2xl shadow-2xl flex flex-col animate-in fade-in slide-in-from-bottom-10 zoom-in-95 duration-300">
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between bg-primary/5 rounded-t-2xl">
                <div className="flex items-center gap-2">
                    <div className="bg-primary/10 p-2 rounded-lg">
                        <Bot className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-bold flex items-center gap-2">
                            RoMC AI <span className="bg-primary text-[10px] text-primary-foreground px-1.5 py-0.5 rounded uppercase font-bold">BETA</span>
                        </h3>
                        {currentContext && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                <Sparkles className="w-3 h-3 text-yellow-500" />
                                Context: {currentContext.name}
                            </p>
                        )}
                    </div>
                </div>
                <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-muted rounded-full transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/5">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={cn(
                            "flex w-full",
                            msg.role === 'user' ? "justify-end" : "justify-start"
                        )}
                    >
                        <div
                            className={cn(
                                "max-w-[85%] rounded-2xl p-3 text-sm",
                                msg.role === 'user'
                                    ? "bg-primary text-primary-foreground rounded-br-none"
                                    : "bg-card border border-border shadow-sm rounded-bl-none"
                            )}
                        >
                            {msg.role === 'assistant' ? (
                                <div className="prose prose-sm dark:prose-invert max-w-none">
                                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                            ) : (
                                msg.content
                            )}
                            <div className="text-[10px] opacity-50 mt-1 flex justify-end">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Suggestions (if logic exists) */}
            {messages.length < 3 && currentContext && (
                <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar">
                    <button onClick={() => askAi("Este sigură această companie?")} className="whitespace-nowrap bg-muted hover:bg-muted/80 text-xs px-3 py-1.5 rounded-full border border-border transition-colors">
                        🛡️ Este sigură?
                    </button>
                    <button onClick={() => askAi("Explică evaluarea de piață")} className="whitespace-nowrap bg-muted hover:bg-muted/80 text-xs px-3 py-1.5 rounded-full border border-border transition-colors">
                        💰 Explică prețul
                    </button>
                </div>
            )}

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-card rounded-b-2xl">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Întreabă despre scor, profit, riscuri..."
                        className="w-full bg-muted/30 border border-border rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:hover:bg-primary transition-all"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
                <div className="text-[10px] text-center text-muted-foreground mt-2">
                    RoMC AI poate face greșeli. Verifică datele importante.
                </div>
            </form>
        </div>
    );
}
