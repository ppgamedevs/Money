'use server';

// import { prisma } from './db'; // Uncomment when DB is live
import { revalidatePath } from 'next/cache';

// Mock DB for signals if Prisma is not fully connected in this env
let MOCK_SIGNALS: any[] = [];

// MOCK DB for Watchlist
let MOCK_WATCHLIST: { userId: string, slugs: string[] }[] = [];

export async function submitSignal(companySlug: string, type: 'INVEST' | 'PARTNER' | 'JOB' | 'BUY') {
    // In real app: const session = await auth(); if (!session) throw new Error("Auth required");
    const userId = "demo-user-" + Math.floor(Math.random() * 1000);

    console.log(`[Signal] User ${userId} signaled ${type} for ${companySlug}`);

    // MOCK STORAGE (Replace with Prisma)
    MOCK_SIGNALS.push({
        id: Math.random().toString(),
        type,
        companySlug,
        userId,
        createdAt: new Date()
    });

    /*
    await prisma.intentSignal.create({
        data: {
            type,
            company: { connect: { slug: companySlug } },
            userId
        }
    });
    */

    revalidatePath(`/companies/${companySlug}`);
    return await getSignalCounts(companySlug);
}

export async function getSignalCounts(companySlug: string) {
    // MOCK AGGREGATION
    // Filter last 30 days
    const now = new Date();
    const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));

    const signals = MOCK_SIGNALS.filter(s =>
        s.companySlug === companySlug
        // && s.createdAt > thirtyDaysAgo // Keep simple for demo
    );

    return {
        invest: signals.filter(s => s.type === 'INVEST').length,
        partner: signals.filter(s => s.type === 'PARTNER').length,
        job: signals.filter(s => s.type === 'JOB').length,
        buy: signals.filter(s => s.type === 'BUY').length,
        total: signals.length
    };
}

export async function toggleWatchlist(userId: string, companySlug: string) {
    console.log(`[Watchlist] User ${userId} toggling ${companySlug}`);

    let userList = MOCK_WATCHLIST.find(u => u.userId === userId);
    if (!userList) {
        userList = { userId, slugs: [] };
        MOCK_WATCHLIST.push(userList);
    }

    if (userList.slugs.includes(companySlug)) {
        userList.slugs = userList.slugs.filter(s => s !== companySlug);
    } else {
        userList.slugs.push(companySlug);
    }

    revalidatePath(`/companies/${companySlug}`); // Optional, maybe revalidate user profile
    return { success: true, isWatching: userList.slugs.includes(companySlug) };
}

export async function getWatchlist(userId: string) {
    const userList = MOCK_WATCHLIST.find(u => u.userId === userId);
    return userList ? userList.slugs : [];
}
