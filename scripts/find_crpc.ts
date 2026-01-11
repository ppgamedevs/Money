
const fs = require('fs');
const path = require('path');

const bvbDataPath = path.join(process.cwd(), 'src/data/bvb_data.json');
const rawData = fs.readFileSync(bvbDataPath, 'utf8');
const companies = JSON.parse(rawData);

const found = companies.find((c: any) => c.id === 'CRPC.RO' || c.name.includes('Carpathia'));

if (found) {
    console.log(JSON.stringify(found, null, 2));
} else {
    console.log('CRPC.RO not found');
}
