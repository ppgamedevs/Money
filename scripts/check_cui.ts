
const fs = require('fs');
const path = require('path');
const companies = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/bvb_data.json'), 'utf8'));
const crpc = companies.find((c: any) => c.id === 'CRPC.RO');
if (crpc) {
    console.log(`CUI: ${crpc.registrationCode}`);
    console.log(`City: ${crpc.city}`);
} else {
    console.log('Not Found');
}
