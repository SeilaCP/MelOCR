import { khnormal } from 'khmer-normalizer';
import fs from 'node:fs';

const data = JSON.parse(fs.readFileSync(new URL('../../data/clear.json', import.meta.url), 'utf8'));

function normalize(records) {
    return records.map(record => ({
        ...record,
        text: khnormal(record.text)
    }));
}

function escapeCsv(value) {
    const text = String(value);
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

const normalizedData = normalize(data);
const headers = Object.keys(normalizedData[0]);
const csv = [
    headers.map(escapeCsv).join(','),
    ...normalizedData.map(record => headers.map(header => escapeCsv(record[header])).join(','))
].join('\r\n') + '\r\n';

const outputPath = new URL('../../data/clear-normalized.csv', import.meta.url);
fs.writeFileSync(outputPath, csv, 'utf8');
console.log('Saved normalized data to data/clear-normalized.csv');