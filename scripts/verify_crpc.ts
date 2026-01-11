
const fs = require('fs');
const path = require('path');
const companies = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/bvb_data.json'), 'utf8'));
const crpc = companies.find((c: any) => c.id === 'CRPC.RO');
console.log(JSON.stringify(crpc, null, 2));
