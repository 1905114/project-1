const fs = require('fs');
const path = require('path');

const brainDir = 'C:\\Users\\Dell\\.gemini\\antigravity\\brain';
const convDirs = fs.readdirSync(brainDir);

for (const convId of convDirs) {
    const logFile = path.join(brainDir, convId, '.system_generated', 'logs', 'overview.txt');
    if (!fs.existsSync(logFile)) continue;
    
    const text = fs.readFileSync(logFile, 'utf8');
    const lines = text.split('\n');
    for (const line of lines) {
        if (!line.toLowerCase().includes('services.ts')) continue;
        if (!line.toLowerCase().includes('meditation') && !line.toLowerCase().includes('mediation')) continue;
        
        try {
            const obj = JSON.parse(line);
            if (obj.tool_calls) {
                for (const tc of obj.tool_calls) {
                    const content = tc.args.CodeContent || tc.args.ReplacementContent;
                    if (content) {
                        const lowContent = content.toLowerCase();
                        if (lowContent.includes('meditation-program') || lowContent.includes('mediation-program')) {
                            console.log(`FOUND in ${convId} Step ${obj.step_index}`);
                            const start = lowContent.indexOf('meditation-program') !== -1 ? lowContent.indexOf('meditation-program') : lowContent.indexOf('mediation-program');
                            console.log(content.substring(Math.max(0, start - 100), Math.min(content.length, start + 1500)));
                            console.log('---');
                        }
                    }
                }
            }
        } catch(e) {}
    }
}
