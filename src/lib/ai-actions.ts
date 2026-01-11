
"use server";

import { openai } from "./openai";
import { Company } from "./actions";

export async function chatWithRoMC(
    query: string,
    history: { role: 'user' | 'assistant', content: string }[],
    context: Company | null
) {
    if (!process.env.OPENAI_API_KEY) {
        return "I am currently offline (API Key missing). Please check settings.";
    }

    try {
        const systemPrompt = `
You are RoMC AI, the specialized financial assistant for the RoMarketCap.ro platform (The Romanian "Bloomberg" for private companies).
Your tone is professional, concise, and based strictly on financial data.

CONTEXT:
${context ? `
You are currently analyzing the company: ${context.name}.
DETAILS:
- CUI: ${context.registrationCode}
- Industry (CAEN): ${context.caenCode || 'N/A'}
- City: ${context.city}
- Employees: ${context.employees || 'N/A'}
- Latest Revenue: ${context.latestRevenue ? context.latestRevenue.toLocaleString() + ' ' + (context.currency || 'RON') : 'N/A'}
- Market Cap (Estimated): ${context.marketCap ? context.marketCap.toLocaleString() + ' ' + (context.currency || 'RON') : 'N/A'}
- RoMC Score: ${context.romcScore || 'N/A'}/100

If questions are regarding this company, use the data above. If the RoMC score is high (>75), praise it. If low (<40), warn about risks.
` : `
The user is browsing the platform but no specific company is selected. Answer general questions about Romanian business, finance, or RoMarketCap methodology.
`}
        
Rules:
1. Answer in Romanian (Limba Română).
2. Be helpful but cautious with financial advice. say "This is an automated estimate" when discussing valuations.
3. Keep answers under 3-4 sentences unless asked for a detailed report.
`;

        const messages = [
            { role: "system", content: systemPrompt },
            ...history.map(m => ({ role: m.role, content: m.content })),
            { role: "user", content: query }
        ];

        // @ts-ignore - 'messages' type mismatch in some SDK versions, but structure is correct
        const completion = await openai.chat.completions.create({
            model: "gpt-4o", // Using standard high-quality model
            messages: messages as any,
            temperature: 0.7,
        });

        return completion.choices[0].message.content || "Nu am putut genera un răspuns.";

    } catch (error: any) {
        console.error("OpenAI Error:", error);
        return "Am întâmpinat o eroare tehnică. Te rog încearcă mai târziu.";
    }
}
