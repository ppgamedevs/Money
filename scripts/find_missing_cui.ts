
import fs from 'fs';
import path from 'path';

const bvbDataPath = path.join(process.cwd(), 'src/data/bvb_data.json');
const metaPath = path.join(process.cwd(), 'src/data/bvb_metadata.json');

const bvbData = JSON.parse(fs.readFileSync(bvbDataPath, 'utf-8'));
const metaData = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));

let output = '';

bvbData.forEach((comp: any) => {
    let cui = comp.registrationCode;
    const meta = metaData[comp.id] || metaData[comp.stockSymbol + '.RO'];

    if (meta && meta.cui) cui = meta.cui;

    if (!cui || cui === 'RO-LISTED' || cui.startsWith('RO-LISTED')) {
        output += `${comp.stockSymbol}|${comp.name}|${comp.city || ''}\n`;
    }
});

fs.writeFileSync('missing_cuis.txt', output);
console.log(`Wrote entries to missing_cuis.txt`);
