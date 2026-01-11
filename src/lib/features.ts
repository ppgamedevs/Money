'use server'

import fs from 'fs/promises';
import path from 'path';

const FLAGS_FILE = path.join(process.cwd(), 'src/data/feature_flags.json');

export interface FeatureFlags {
    useEodhdApi: boolean;
    useAnafApi: boolean;
    useTermeneApi: boolean;
    maintenanceMode: boolean;
}

const DEFAULT_FLAGS: FeatureFlags = {
    useEodhdApi: false,
    useAnafApi: false, // Default false until implemented
    useTermeneApi: false,
    maintenanceMode: false,
};

export async function getFeatureFlags(): Promise<FeatureFlags> {
    try {
        const data = await fs.readFile(FLAGS_FILE, 'utf-8');
        return { ...DEFAULT_FLAGS, ...JSON.parse(data) };
    } catch (error) {
        // If file doesn't exist, return defaults (and maybe create it)
        return DEFAULT_FLAGS;
    }
}

export async function toggleFeature(key: keyof FeatureFlags, value: boolean) {
    const current = await getFeatureFlags();
    const updated = { ...current, [key]: value };

    // Ensure directory exists
    await fs.mkdir(path.dirname(FLAGS_FILE), { recursive: true });
    await fs.writeFile(FLAGS_FILE, JSON.stringify(updated, null, 2));

    return updated;
}
