const fs = require('fs');
const path = require('path');

const files = [
    'c:/Users/KSHITU/Downloads/online-puja_all-keywords_us_2026-01-01.csv',
    'c:/Users/KSHITU/Downloads/puja_broad-match_in_2025-12-30.csv'
];

let allKeywords = [];

files.forEach(file => {
    try {
        if (fs.existsSync(file)) {
            const content = fs.readFileSync(file, 'utf8');
            const lines = content.split('\n').filter(l => l.trim() !== '');
            // Skip header
            for (let i = 1; i < lines.length; i++) {
                // Parse CSV line correctly handling quotes
                const parts = lines[i].match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
                if (!parts) continue;

                // Flexible parsing based on file structure (checking volume/KD columns)
                // US File: Keyword,Intent,Volume,KD,CPC,SERP
                // Broad Match: Keyword,Intent,Volume,KD,CPC,SERP

                // Simple regex split for basic CSV
                const cols = lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);

                if (cols.length >= 4) {
                    const keyword = cols[0].replace(/"/g, '').trim();
                    const intent = cols[1].replace(/"/g, '').trim();
                    const volume = parseInt(cols[2]) || 0;
                    const kd = parseInt(cols[3]) || 0;

                    allKeywords.push({ keyword, intent, volume, kd, source: path.basename(file) });
                }
            }
        }
    } catch (e) {
        console.error(`Error reading ${file}:`, e.message);
    }
});

// Filter Criteria
const lowCompetition = allKeywords.filter(k => k.kd < 30 && k.volume > 0);
const transactional = allKeywords.filter(k => k.intent.toLowerCase().includes('transactional') || k.intent.toLowerCase().includes('commercial'));
const pujaSpecific = allKeywords.filter(k =>
    k.keyword.includes('puja') &&
    !k.keyword.includes('movie') &&
    !k.keyword.includes('song') &&
    !k.keyword.includes('video') &&
    !k.keyword.includes('mp3') &&
    !k.keyword.includes('invitation') &&
    !k.keyword.includes('card')
);

// Extract potential Puja Names (simple heuristic: words before 'puja')
const pujaNames = {};
pujaSpecific.forEach(k => {
    const match = k.keyword.match(/([a-zA-Z\s]+) (puja|pooja)/i);
    if (match && match[1]) {
        const name = match[1].trim();
        // Filter out common modifiers
        if (!['online', 'book', 'best', 'buy', 'free', 'hindu'].includes(name.toLowerCase())) {
            pujaNames[name] = (pujaNames[name] || 0) + k.volume;
        }
    }
});

// Sort top opportunities
const opportunities = pujaSpecific
    .filter(k => k.kd < 40 && k.volume > 20)
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 50);

console.log('--- POTENTIAL PUJA NAMES (By Volume) ---');
Object.entries(pujaNames)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 20)
    .forEach(([name, vol]) => console.log(`${name}: ${vol}`));

console.log('\n--- TOP LOW-COMPETITION OPPORTUNITIES ---');
opportunities.forEach(k => {
    console.log(`[KD:${k.kd} Vol:${k.volume}] ${k.keyword} (${k.intent})`);
});
