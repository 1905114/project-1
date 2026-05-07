const fs = require('fs');
const path = require('path');

const hDir = path.join(process.env.APPDATA, 'Code/User/History');
let results = [];

function walk(dir) {
    if (!fs.existsSync(dir)) return;
    const items = fs.readdirSync(dir);
    for (const item of items) {
        const full = path.join(dir, item);
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
            walk(full);
        } else if (stat.size > 15000 && !item.endsWith('.json')) {
            try {
                const content = fs.readFileSync(full, 'utf8');
                if (content.includes('ServiceDetailPage') && content.includes('import') && !content.includes('\0')) {
                    results.push({ path: full, size: stat.size, mtime: stat.mtime });
                }
            } catch(e) {}
        }
    }
}

walk(hDir);
results.sort((a, b) => b.mtime - a.mtime);
for (const r of results.slice(0, 15)) {
    console.log(`${r.mtime.toISOString()} | ${r.size} bytes | ${r.path}`);
}
