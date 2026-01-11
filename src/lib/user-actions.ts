
'use server';

import fs from 'fs';
import path from 'path';

export async function submitClaim(formData: FormData) {
    try {
        const rawData = {
            name: formData.get('name'),
            email: formData.get('email'),
            role: formData.get('role'),
            phone: formData.get('phone'),
            companyName: formData.get('companyName'),
            timestamp: new Date().toISOString()
        };

        // In production: await prisma.claim.create({ ... })
        // MVP: Append to a local JSON file to persist "proof"
        const claimsPath = path.join(process.cwd(), 'src/data/claims_log.json');

        let claims = [];
        try {
            const content = await fs.promises.readFile(claimsPath, 'utf-8');
            claims = JSON.parse(content);
        } catch (e) {
            // File doesn't exist yet, that's fine
        }

        claims.push(rawData);
        await fs.promises.writeFile(claimsPath, JSON.stringify(claims, null, 2));

        return { success: true, message: "Claim recorded" };
    } catch (e) {
        console.error("Claim Error", e);
        return { success: false, message: "Error" };
    }
}

export async function submitIntent(companySlug: string, type: 'INVEST' | 'PARTNER' | 'BUY' | 'HIRE') {
    try {
        // In production: await prisma.intentSignal.create({ ... })
        const signalsPath = path.join(process.cwd(), 'src/data/signals_log.json');

        let signals: any[] = [];
        try {
            const content = await fs.promises.readFile(signalsPath, 'utf-8');
            signals = JSON.parse(content);
        } catch (e) {
            // File doesn't exist yet
        }

        const newSignal = {
            companySlug,
            type,
            timestamp: new Date().toISOString()
        };

        signals.push(newSignal);
        await fs.promises.writeFile(signalsPath, JSON.stringify(signals, null, 2));

        // Calculate Stats (Feedback Loop)
        // Count signals for this company + type in last 30 days
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const recentCount = signals.filter(s =>
            s.companySlug === companySlug &&
            s.type === type &&
            new Date(s.timestamp) > thirtyDaysAgo
        ).length;

        // Simulate "other people" to avoid "1 signal" depression for new companies
        // If count is 1 (just me), maybe show a "masked" number or just the real one. 
        // User asked for: "Această companie are acum +1 semnal..." -> implying cumulative.

        return { success: true, count: recentCount };
    } catch (e) {
        console.error("Signal Error", e);
        return { success: false, count: 0 };
    }
}
