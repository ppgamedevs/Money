'use server';

import { revalidatePath } from 'next/cache';

// IN-MEMORY MOCK DB
// Map<UserId, Points>
const USER_POINTS = new Map<string, number>();
USER_POINTS.set('demo', 100); // Start demo user with 100 pts
USER_POINTS.set('guest', 0);

// Map<UserId, Set<UnlockedFeatureId>>
const USER_UNLOCKS = new Map<string, Set<string>>();

export async function getUserPoints(userId: string) {
    if (!USER_POINTS.has(userId)) {
        USER_POINTS.set(userId, 100); // Default welcome bonus
    }
    return USER_POINTS.get(userId) || 0;
}

export async function unlockFeature(userId: string, featureId: string, cost: number) {
    const currentPoints = await getUserPoints(userId);

    if (currentPoints < cost) {
        return { success: false, message: "Fonduri insuficiente" };
    }

    // Deduct points
    USER_POINTS.set(userId, currentPoints - cost);

    // Save Unlock
    if (!USER_UNLOCKS.has(userId)) {
        USER_UNLOCKS.set(userId, new Set());
    }
    USER_UNLOCKS.get(userId)?.add(featureId);

    revalidatePath('/'); // Revalidate globally or specific path
    return { success: true, newBalance: currentPoints - cost };
}

export async function checkUnlockStatus(userId: string, featureId: string) {
    if (!USER_UNLOCKS.has(userId)) return false;
    return USER_UNLOCKS.get(userId)?.has(featureId) || false;
}

export async function getLeadershipData(companySlug: string) {
    // Mock Data for Leadership
    return [
        { name: "Popescu Ion", role: "Administrator", since: "2018" },
        { name: "Investment Holding SRL", role: "Acționar (85%)", since: "2020" },
        { name: "Ionescu Maria", role: "Director Financiar", since: "2022" }
    ];
}
