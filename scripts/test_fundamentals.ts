import 'dotenv/config';

const EODHD_API_TOKEN = '695e606c9e1572.76900375';

async function testSymbol(symbol: string) {
    const url = `https://eodhd.com/api/fundamentals/${symbol}?api_token=${EODHD_API_TOKEN}&fmt=json`;
    console.log(`\n--- Tesing ${symbol} ---`);
    console.log(`URL: ${url}`);

    try {
        const res = await fetch(url);
        if (!res.ok) {
            console.log(`Error ${res.status}: ${await res.text()}`);
            return;
        }

        const text = await res.text();
        try {
            const data = JSON.parse(text);
            const financials = data?.Financials?.Income_Statement?.yearly;
            if (financials) {
                console.log('SUCCESS! Got Financials.');
                console.log(`Revenue Last Year: ${Object.values(financials)[0].totalRevenue}`);
            } else {
                console.log('Success response but NO Financials object found.');
                // console.log(text.substring(0, 200)); 
            }
        } catch (e) {
            console.log('Failed to parse JSON:', text.substring(0, 100));
        }
    } catch (e) {
        console.error('Exception:', e);
    }
}

async function run() {
    await testSymbol('AAPL.US'); // Should work on Demo key
    await testSymbol('TLV.BU');  // Real BVB target
}

run();
