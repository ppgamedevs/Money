
import { getCompanies } from '../src/lib/actions';

async function test() {
    console.log("--- DEBUG START ---");
    const result = await getCompanies('', 'all', 1, 50);
    console.log(`Total Companies: ${result.totalCount}`);

    const publicComps = result.companies.filter(c => c.isPublic);
    console.log(`Public Companies Count: ${publicComps.length}`);

    const hidro = result.companies.find(c => c.stockSymbol === 'H2O');
    if (hidro) {
        console.log(`Hidroelectrica: Name=${hidro.name}, isPublic=${hidro.isPublic}, MarketCap=${hidro.marketCap}`);
    } else {
        console.log("Hidroelectrica NOT found!");
    }
    console.log("--- DEBUG END ---");
}

test();
