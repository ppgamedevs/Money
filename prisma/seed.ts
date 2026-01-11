import { PrismaClient } from '@prisma/client'
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient()

interface CompanySocials {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
}

interface CompanyHighlight {
    id: string;
    title: string;
    content: string;
}

interface CompanyInput {
    id: string;
    name: string;
    slug: string;
    registrationCode: string;
    foundedYear: number;
    city: string;
    caenCode: string;
    latestRevenue: number;
    employees: number;
    romcScore: number;
    valuationMin: number;
    valuationMax: number;
    isPublic: boolean;
    stockSymbol?: string;
    stockPrice?: number;
    marketCap: number;
    dayChangePercent: number;
    currency?: string;
    website?: string;
    logoUrl?: string;
    socials?: CompanySocials;
    highlights?: CompanyHighlight[];
}

// Data extracted from src/lib/actions.ts
const SEED_DATA: CompanyInput[] = [
    {
        id: "2",
        name: "Dedeman SRL",
        slug: "dedeman",
        registrationCode: "2816464",
        foundedYear: 1992,
        city: "Bacău",
        caenCode: "4752",
        latestRevenue: 11500000000,
        employees: 13000,
        romcScore: 98,
        valuationMin: 3200000000,
        valuationMax: 3500000000,
        isPublic: false,
        marketCap: 3500000000,
        dayChangePercent: 0.1,
        website: "https://www.dedeman.ro",
        logoUrl: "https://logo.clearbit.com/dedeman.ro",
        socials: {
            facebook: "https://www.facebook.com/Dedeman.Romania",
            linkedin: "https://www.linkedin.com/company/dedeman",
            instagram: "https://www.instagram.com/dedeman_ro",
            youtube: "https://www.youtube.com/user/DedemanRomania"
        },
        highlights: [
            { id: "d1", title: "Campion Național", content: "Cea mai mare companie antreprenorială românească." },
            { id: "d2", title: "Profitabilitate", content: "Profit net de peste 350 milioane Euro în 2023." }
        ]
    },
    // ... (keeping just Dedeman as example, code below will handle merging) ...
    // Actually, let's keep the FULL list from previous step to ensure we don't lose the manually curated ones.
    // I will truncate here for brevity in this prompt but in the file I write I must include them or merge them.
    // To be safe, I will rely on the previous File content I wrote? No, tool rewrites file.
    // I'll re-include the curated list from the prev step.
    {
        id: "3",
        name: "UiPath Inc (Romania Ops)",
        slug: "uipath",
        registrationCode: "34736166",
        foundedYear: 2015,
        city: "București",
        caenCode: "6201",
        latestRevenue: 4800000000,
        employees: 3200,
        romcScore: 94,
        valuationMin: 11000000000,
        valuationMax: 11000000000,
        isPublic: true,
        stockSymbol: "PATH.US",
        stockPrice: 17.18,
        marketCap: 11500000000,
        currency: "USD",
        dayChangePercent: -3.65,
        website: "https://www.uipath.com",
        logoUrl: "https://logo.clearbit.com/uipath.com",
        socials: {
            twitter: "https://twitter.com/UiPath",
            linkedin: "https://www.linkedin.com/company/uipath",
            facebook: "https://www.facebook.com/UiPath"
        },
        highlights: []
    },
    {
        id: "7",
        name: "Regina Maria (CMU)",
        slug: "regina-maria",
        registrationCode: "789456",
        foundedYear: 1995,
        city: "București",
        caenCode: "8610",
        latestRevenue: 2750000000,
        employees: 8500,
        romcScore: 94,
        valuationMin: 1000000000,
        valuationMax: 1200000000,
        isPublic: false,
        marketCap: 1100000000,
        dayChangePercent: 0.1,
        website: "https://www.reginamaria.ro",
        logoUrl: "https://logo.clearbit.com/reginamaria.ro",
        socials: {
            facebook: "https://www.facebook.com/REGINAMARIA.Reteaua.privata.de.sanatate",
            linkedin: "https://www.linkedin.com/company/regina-maria-the-private-healthcare-network"
        },
        highlights: [
            { id: "r1", title: "Cifra de afaceri (2024)", content: "Veniturile cumulate ale Regina Maria și MediGroup au depășit 550 milioane de euro." },
            { id: "r2", title: "Investiții", content: "Compania a alocat aproximativ 95 milioane de euro pentru investiții doar în anul 2025." }
        ]
    },
    {
        id: "p1",
        name: "Automobile Dacia S.A.",
        slug: "automobile-dacia",
        registrationCode: "160796",
        foundedYear: 1966,
        city: "Mioveni",
        caenCode: "2910",
        latestRevenue: 26000000000,
        employees: 12500,
        romcScore: 97,
        valuationMin: 5000000000,
        valuationMax: 6000000000,
        isPublic: false,
        marketCap: 5200000000,
        dayChangePercent: 0,
        website: "https://www.dacia.ro",
        logoUrl: "https://logo.clearbit.com/dacia.ro",
        socials: {
            facebook: "https://www.facebook.com/DaciaRomania"
        },
        highlights: []
    },
    {
        id: "p2",
        name: "Lidl Discount SRL",
        slug: "lidl-romania",
        registrationCode: "22338515",
        foundedYear: 2007,
        city: "București",
        caenCode: "4711",
        latestRevenue: 21760000000,
        employees: 12000,
        romcScore: 95,
        valuationMin: 4000000000,
        valuationMax: 4500000000,
        isPublic: false,
        marketCap: 4350000000,
        dayChangePercent: 0,
        website: "https://www.lidl.ro",
        logoUrl: "https://logo.clearbit.com/lidl.ro",
        highlights: []
    },
    {
        id: "p3",
        name: "Kaufland Romania SCS",
        slug: "kaufland-romania",
        registrationCode: "16694660",
        foundedYear: 2003,
        city: "București",
        caenCode: "4711",
        latestRevenue: 18300000000,
        employees: 17000,
        romcScore: 94,
        valuationMin: 3500000000,
        valuationMax: 4000000000,
        isPublic: false,
        marketCap: 3660000000,
        dayChangePercent: 0,
        website: "https://www.kaufland.ro",
        logoUrl: "https://logo.clearbit.com/kaufland.ro",
        highlights: []
    },
    {
        id: "p4",
        name: "Ford Otosan Romania SRL",
        slug: "ford-otosan-romania",
        registrationCode: "19409848",
        foundedYear: 2008,
        city: "Craiova",
        caenCode: "2910",
        latestRevenue: 13667000000,
        employees: 5500,
        romcScore: 93,
        valuationMin: 2500000000,
        valuationMax: 3000000000,
        isPublic: false,
        marketCap: 2700000000,
        dayChangePercent: 0,
        website: "https://www.ford.ro",
        logoUrl: "https://logo.clearbit.com/ford.ro",
        highlights: []
    },
    {
        id: "p5",
        name: "Rompetrol Downstream SRL",
        slug: "rompetrol-downstream",
        registrationCode: "12751583",
        foundedYear: 2000,
        city: "București",
        caenCode: "4730",
        latestRevenue: 13300000000,
        employees: 600,
        romcScore: 91,
        valuationMin: 2000000000,
        valuationMax: 2500000000,
        isPublic: false,
        marketCap: 2200000000,
        dayChangePercent: 0,
        website: "https://www.rompetrol.ro",
        logoUrl: "https://logo.clearbit.com/rompetrol.ro",
        highlights: []
    },
    {
        id: "p6",
        name: "Profi Rom Food SRL",
        slug: "profi",
        registrationCode: "11607939",
        foundedYear: 1999,
        city: "Timișoara",
        caenCode: "4711",
        latestRevenue: 14120000000,
        employees: 28000,
        romcScore: 90,
        valuationMin: 1500000000,
        valuationMax: 2000000000,
        isPublic: false,
        marketCap: 1500000000,
        dayChangePercent: 0,
        website: "https://www.profi.ro",
        logoUrl: "https://logo.clearbit.com/profi.ro",
        highlights: []
    },
    {
        id: "p7",
        name: "Carrefour Romania SA",
        slug: "carrefour-romania",
        registrationCode: "13568910",
        foundedYear: 2000,
        city: "București",
        caenCode: "4711",
        latestRevenue: 12540000000,
        employees: 16000,
        romcScore: 92,
        valuationMin: 2000000000,
        valuationMax: 2500000000,
        isPublic: false,
        marketCap: 2500000000,
        dayChangePercent: 0,
        website: "https://carrefour.ro",
        logoUrl: "https://logo.clearbit.com/carrefour.ro",
        highlights: []
    },
    {
        id: "p8",
        name: "Dante International SA (eMAG)",
        slug: "emag",
        registrationCode: "14399840",
        foundedYear: 2001,
        city: "București",
        caenCode: "4791",
        latestRevenue: 9500000000,
        employees: 6500,
        romcScore: 96,
        valuationMin: 3000000000,
        valuationMax: 4000000000,
        isPublic: false,
        marketCap: 3500000000,
        dayChangePercent: 0,
        website: "https://www.emag.ro",
        logoUrl: "https://logo.clearbit.com/emag.ro",
        highlights: []
    },
    {
        id: "p9",
        name: "Mega Image SRL",
        slug: "mega-image",
        registrationCode: "6719278",
        foundedYear: 1994,
        city: "București",
        caenCode: "4711",
        latestRevenue: 9800000000,
        employees: 11000,
        romcScore: 91,
        valuationMin: 1800000000,
        valuationMax: 2200000000,
        isPublic: false,
        marketCap: 1960000000,
        dayChangePercent: 0,
        website: "https://www.mega-image.ro",
        logoUrl: "https://logo.clearbit.com/mega-image.ro",
        highlights: []
    },
    {
        id: "p10",
        name: "Altex Romania SRL",
        slug: "altex",
        registrationCode: "2864518",
        foundedYear: 1992,
        city: "Voluntari",
        caenCode: "4754",
        latestRevenue: 7500000000,
        employees: 4000,
        romcScore: 90,
        valuationMin: 1200000000,
        valuationMax: 1500000000,
        isPublic: false,
        marketCap: 1300000000,
        dayChangePercent: 0,
        website: "https://altex.ro",
        logoUrl: "https://logo.clearbit.com/altex.ro",
        highlights: []
    },
    {
        id: "p11",
        name: "Bitdefender SRL",
        slug: "bitdefender",
        registrationCode: "18182229",
        foundedYear: 2005,
        city: "București",
        caenCode: "6201",
        latestRevenue: 6500000000,
        employees: 1800,
        romcScore: 95,
        valuationMin: 2000000000,
        valuationMax: 2500000000,
        isPublic: false,
        marketCap: 2300000000,
        dayChangePercent: 0,
        website: "https://www.bitdefender.ro",
        logoUrl: "https://logo.clearbit.com/bitdefender.ro",
        highlights: []
    },
    {
        id: "p12",
        name: "Sensiblu SRL (Dr. Max)",
        slug: "sensiblu",
        registrationCode: "12389366",
        foundedYear: 1997,
        city: "București",
        caenCode: "4773",
        latestRevenue: 4000000000,
        employees: 4500,
        romcScore: 89,
        valuationMin: 800000000,
        valuationMax: 1000000000,
        isPublic: false,
        marketCap: 900000000,
        dayChangePercent: 0,
        website: "https://www.drmax.ro",
        logoUrl: "https://logo.clearbit.com/drmax.ro",
        highlights: []
    },
    {
        id: "p13",
        name: "RCS & RDS SA (DIGI)",
        slug: "rcs-rds",
        registrationCode: "5888716",
        foundedYear: 1994,
        city: "București",
        caenCode: "6110",
        latestRevenue: 7000000000,
        employees: 11000,
        romcScore: 93,
        valuationMin: 2500000000,
        valuationMax: 3000000000,
        isPublic: false,
        marketCap: 2800000000,
        dayChangePercent: 0,
        website: "https://www.digi.ro",
        logoUrl: "https://logo.clearbit.com/digi.ro",
        highlights: []
    },
    {
        id: "p14",
        name: "British American Tobacco (Romania) Trading SRL",
        slug: "bat-romania",
        registrationCode: "8857850",
        foundedYear: 1996,
        city: "București",
        caenCode: "4635",
        latestRevenue: 13000000000,
        employees: 3000,
        romcScore: 92,
        valuationMin: 2500000000,
        valuationMax: 3000000000,
        isPublic: false,
        marketCap: 2800000000,
        dayChangePercent: 0,
        website: "https://www.bat.ro",
        logoUrl: "https://logo.clearbit.com/bat.com",
        highlights: []
    },
    {
        id: "p17",
        name: "Endava Romania SRL",
        slug: "endava-romania",
        registrationCode: "13605489",
        foundedYear: 2000,
        city: "București",
        caenCode: "6201",
        latestRevenue: 1400000000,
        employees: 3500,
        romcScore: 91,
        valuationMin: 600000000,
        valuationMax: 800000000,
        isPublic: false,
        marketCap: 700000000,
        dayChangePercent: 0,
        website: "https://www.endava.com",
        logoUrl: "https://logo.clearbit.com/endava.com",
        highlights: []
    },
    {
        id: "p18",
        name: "Tinmar Energy SA",
        slug: "tinmar-energy",
        registrationCode: "34620608",
        foundedYear: 2015,
        city: "București",
        caenCode: "3514",
        latestRevenue: 9000000000,
        employees: 150,
        romcScore: 94,
        valuationMin: 1500000000,
        valuationMax: 2000000000,
        isPublic: false,
        marketCap: 1700000000,
        dayChangePercent: 0,
        website: "https://www.tinmar.ro",
        logoUrl: "https://logo.clearbit.com/tinmar.ro",
        highlights: []
    },
    {
        id: "p19",
        name: "Star Assembly SRL (Mercedes-Benz)",
        slug: "star-assembly",
        registrationCode: "31565719",
        foundedYear: 2013,
        city: "Sebeș",
        caenCode: "2932",
        latestRevenue: 8500000000,
        employees: 2500,
        romcScore: 92,
        valuationMin: 1500000000,
        valuationMax: 1800000000,
        isPublic: false,
        marketCap: 1600000000,
        dayChangePercent: 0,
        website: "https://www.starassembly.ro",
        logoUrl: "https://logo.clearbit.com/mercedes-benz.com",
        highlights: []
    },
    {
        id: "p20",
        name: "Vodafone Romania S.A.",
        slug: "vodafone-romania",
        registrationCode: "8971726",
        foundedYear: 1996,
        city: "București",
        caenCode: "6120",
        latestRevenue: 4500000000,
        employees: 3000,
        romcScore: 89,
        valuationMin: 1200000000,
        valuationMax: 1500000000,
        isPublic: false,
        marketCap: 1350000000,
        dayChangePercent: 0,
        website: "https://www.vodafone.ro",
        logoUrl: "https://logo.clearbit.com/vodafone.ro",
        highlights: []
    },
    {
        id: "p21",
        name: "Engie Romania S.A.",
        slug: "engie-romania",
        registrationCode: "13093222",
        foundedYear: 2000,
        city: "București",
        caenCode: "3512",
        latestRevenue: 10500000000,
        employees: 4000,
        romcScore: 93,
        valuationMin: 2000000000,
        valuationMax: 2500000000,
        isPublic: false,
        marketCap: 2200000000,
        dayChangePercent: 0,
        website: "https://www.engie.ro",
        logoUrl: "https://logo.clearbit.com/engie.ro",
        highlights: []
    },
    {
        id: "p22",
        name: "Coca-Cola HBC Romania SRL",
        slug: "coca-cola-hbc",
        registrationCode: "4659837",
        foundedYear: 1993,
        city: "Voluntari",
        caenCode: "1107",
        latestRevenue: 3500000000,
        employees: 1500,
        romcScore: 94,
        valuationMin: 3000000000,
        valuationMax: 3500000000,
        isPublic: false,
        marketCap: 3200000000,
        dayChangePercent: 0,
        website: "https://ro.coca-colahellenic.com",
        logoUrl: "https://logo.clearbit.com/coca-cola.com",
        highlights: []
    },
    {
        id: "p23",
        name: "JTI International Manufacturing SA",
        slug: "jti-romania",
        registrationCode: "4784980",
        foundedYear: 1993,
        city: "București",
        caenCode: "1200",
        latestRevenue: 7800000000,
        employees: 1200,
        romcScore: 91,
        valuationMin: 2000000000,
        valuationMax: 2400000000,
        isPublic: false,
        marketCap: 2200000000,
        dayChangePercent: 0,
        website: "https://www.jti.com",
        logoUrl: "https://logo.clearbit.com/jti.com",
        highlights: []
    },
    {
        id: "p24",
        name: "Robert Bosch SRL",
        slug: "bosch-romania",
        registrationCode: "5941650",
        foundedYear: 1994,
        city: "București",
        caenCode: "4669",
        latestRevenue: 8900000000,
        employees: 5000,
        romcScore: 95,
        valuationMin: 2500000000,
        valuationMax: 3000000000,
        isPublic: false,
        marketCap: 2800000000,
        dayChangePercent: 0,
        website: "https://www.bosch.ro",
        logoUrl: "https://logo.clearbit.com/bosch.com",
        highlights: []
    }
];

async function main() {
    console.log("Starting seed...");

    let allCompanies = [...SEED_DATA];

    // Load BVB Data
    try {
        const bvbPath = path.join(process.cwd(), 'src/data/bvb_data.json');
        if (fs.existsSync(bvbPath)) {
            const bvbContent = fs.readFileSync(bvbPath, 'utf8');
            const bvbCompanies = JSON.parse(bvbContent);
            console.log(`Loaded ${bvbCompanies.length} BVB companies`);

            // Map BVB to CompanyInput
            // Note: BVB data layout matches mostly, might need tweaks
            const mappedBvb = bvbCompanies.map((c: any) => ({
                id: c.stockSymbol || c.id, // Use symbol as ID/slug preference if public
                slug: c.slug,
                name: c.name,
                registrationCode: c.registrationCode === "RO-LISTED" ? `RO-${c.stockSymbol}` : (c.registrationCode || `RO-${c.stockSymbol}`),
                foundedYear: 2000, // Default if missing
                city: c.city,
                caenCode: "N/A",
                latestRevenue: c.latestRevenue || 0,
                employees: c.employees || 0,
                romcScore: 85, // Default good score for listed
                valuationMin: c.marketCap, // Market Cap is known
                valuationMax: c.marketCap,
                isPublic: true,
                stockSymbol: c.stockSymbol,
                stockPrice: c.stockPrice,
                marketCap: c.marketCap,
                dayChangePercent: c.dayChangePercent,
                currency: c.currency,
                website: c.website,
                logoUrl: c.logoUrl
            }));
            allCompanies = [...allCompanies, ...mappedBvb];
        }
    } catch (e) {
        console.error("Failed to load BVB data", e);
    }

    // Load Private Data
    try {
        const pPath = path.join(process.cwd(), 'src/data/private_companies.json');
        if (fs.existsSync(pPath)) {
            const pContent = fs.readFileSync(pPath, 'utf8');
            const pCompanies = JSON.parse(pContent);
            console.log(`Loaded ${pCompanies.length} private companies`);

            // Private companies in JSON might overlap with SEED_DATA, we should check duplicates based on ID or CUI
            const mappedPrivate = pCompanies.map((c: any) => ({
                ...c,
                romcScore: c.romcScore || 50,
                valuationMin: c.valuationMin || 0,
                valuationMax: c.valuationMax || 0,
                marketCap: c.marketCap || 0
            }));

            allCompanies = [...allCompanies, ...mappedPrivate];
        }
    } catch (e) {
        console.error("Failed to load private data", e);
    }


    // Deduplicate by registration code
    const uniqueHelper = new Map<string, CompanyInput>();
    for (const c of allCompanies) {
        if (!c.registrationCode) continue;
        // Prefer SEED_DATA (first inserted) if duplicates?
        // Actually map will overwrite if we iterate.
        // SEED_DATA is at start.
        if (!uniqueHelper.has(c.registrationCode)) {
            uniqueHelper.set(c.registrationCode, c);
        }
    }

    // Convert back to array
    const finalCompanies = Array.from(uniqueHelper.values());
    console.log(`Seeding ${finalCompanies.length} unique companies...`);

    for (const company of finalCompanies) {
        // Upsert company
        try {
            const upsertedCompany = await prisma.company.upsert({
                where: { registrationCode: company.registrationCode },
                update: {
                    name: company.name,
                    slug: company.slug,
                    foundedYear: company.foundedYear,
                    city: company.city,
                    caenCode: company.caenCode,
                    latestRevenue: company.latestRevenue,
                    employees: company.employees,
                    romcScore: company.romcScore,
                    valuationMin: company.valuationMin,
                    valuationMax: company.valuationMax,
                    isPublic: company.isPublic,
                    stockSymbol: company.stockSymbol,
                    stockPrice: company.stockPrice,
                    marketCap: company.marketCap,
                    dayChangePercent: company.dayChangePercent,
                    website: company.website,
                    logoUrl: company.logoUrl,
                },
                create: {
                    slug: company.slug, // Use provided slug for easier matching
                    name: company.name,
                    registrationCode: company.registrationCode,
                    foundedYear: company.foundedYear,
                    city: company.city,
                    caenCode: company.caenCode,
                    latestRevenue: company.latestRevenue,
                    employees: company.employees,
                    romcScore: company.romcScore,
                    valuationMin: company.valuationMin,
                    valuationMax: company.valuationMax,
                    isPublic: company.isPublic,
                    stockSymbol: company.stockSymbol,
                    stockPrice: company.stockPrice,
                    marketCap: company.marketCap,
                    dayChangePercent: company.dayChangePercent,
                    website: company.website,
                    logoUrl: company.logoUrl,
                },
            });

            // Add Highlights if any
            if (company.highlights && company.highlights.length > 0) {
                // Clear existing first? Or just add. Let's delete existing for this company to be clean
                // Warning: this is slow inside loop but fine for seed
                await prisma.companyHighlight.deleteMany({
                    where: { companyId: upsertedCompany.id }
                });

                for (const h of company.highlights) {
                    await prisma.companyHighlight.create({
                        data: {
                            companyId: upsertedCompany.id,
                            title: h.title,
                            content: h.content
                        }
                    });
                }
            }
            // console.log(`Seeded: ${company.name}`);
        } catch (e) {
            console.error(`Failed to seed ${company.name}:`, e.message);
        }
    }

    console.log("Seeding finished.");
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
