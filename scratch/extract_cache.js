const fs = require('fs');

const cacheFile = '.next/dev/server/chunks/ssr/[root-of-the-server]__adacc0af._.js';
const content = fs.readFileSync(cacheFile, 'utf8');

const funcStart = content.indexOf('async function ServiceDetailPage');
// Get more content
const chunk = content.substring(funcStart, funcStart + 60000);
fs.writeFileSync('scratch/func_full.txt', chunk, 'utf8');
console.log(`Saved ${chunk.length} chars`);

// Also find what comes after the About the Practice section
// Search for patterns after line 328
const aboutIdx = content.indexOf('About the Practice', funcStart);
if (aboutIdx !== -1) {
    const afterAbout = content.substring(aboutIdx, aboutIdx + 5000);
    console.log('\n=== After "About the Practice" ===');
    
    // Extract text strings (children values)
    const childrenMatches = afterAbout.match(/children:\s*"([^"]+)"/g) || [];
    for (const m of childrenMatches) {
        console.log(m);
    }
}

// Find the end of the function - look for the closing of the module
const moduleEnd = content.indexOf('}, "[project]/src/app/services/[slug]/page.tsx"', funcStart);
if (moduleEnd !== -1) {
    console.log(`\nFunction module ends at offset: ${moduleEnd - funcStart} chars from function start`);
    const fullFunc = content.substring(funcStart, moduleEnd + 200);
    fs.writeFileSync('scratch/func_complete.txt', fullFunc, 'utf8');
    console.log(`Saved complete function: ${fullFunc.length} chars`);
}
