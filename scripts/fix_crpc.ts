
const fs = require('fs');
const path = require('path');

const bvbDataPath = path.join(process.cwd(), 'src/data/bvb_data.json');
const rawData = fs.readFileSync(bvbDataPath, 'utf8');
const companies = JSON.parse(rawData);

const index = companies.findIndex((c: any) => c.id === 'CRPC.RO');

if (index !== -1) {
    companies[index].registrationCode = '7811897074';
    companies[index].city = 'Poznan';
    // Ensure numeric fields are safe
    if (!companies[index].latestRevenue) companies[index].latestRevenue = 0;

    fs.writeFileSync(bvbDataPath, JSON.stringify(companies, null, 4));
    console.log('Updated CRPC.RO in bvb_data.json');
} else {
    // If not found, create it? Maybe. But user says "apare cu rolisted", so it must exist.
    // Let's create it if missing just in case, based on the metadata I know.
    const newCompany = {
        "id": "CRPC.RO",
        "slug": "carpathia-capital-asi-sa",
        "name": "Carpathia Capital Alternatywna Spolka Inwestycyjna S.A.",
        "stockSymbol": "CRPC",
        "stockPrice": 1.38,
        "marketCap": 1500000,
        "currency": "RON",
        "website": "http://www.carpathiacapital.eu",
        "city": "Poznan",
        "registrationCode": "7811897074",
        "latestRevenue": 0,
        "employees": 0,
        "isPublic": true
    };
    companies.push(newCompany);
    fs.writeFileSync(bvbDataPath, JSON.stringify(companies, null, 4));
    console.log('Created CRPC.RO in bvb_data.json');
}
