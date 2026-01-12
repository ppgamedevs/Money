
const { getCompanies } = require('./src/lib/actions');
const { prisma } = require('./src/lib/db');

async function test() {
    console.log("--- Connectivity Check ---");
    try {
        const count = await prisma.company.count();
        console.log(`Database Connected: Yes. Total Companies: ${count}`);

        const top = await getCompanies('', 'all', 1, 1);
        console.log(`Actions Layer: Working. Top Company: ${top.companies[0]?.name}`);
    } catch (e) {
        console.error("Connectivity Failed:", e);
        process.exit(1);
    }
}

test();
