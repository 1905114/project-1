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
        if (!line.includes('services.ts')) continue;
        if (!line.includes('meditation-program')) continue;
        
        try {
            const obj = JSON.parse(line);
            // Search in tool_calls
            if (obj.tool_calls) {
                for (const tc of obj.tool_calls) {
                    const content = tc.args.CodeContent || tc.args.ReplacementContent;
                    if (content && content.includes('meditation-program')) {
                        console.log(`FOUND in ${convId} Step ${obj.step_index}`);
                        const start = content.indexOf('slug: "meditation-program"');
                        if (start !== -1) {
                            console.log(content.substring(start - 50, start + 1000));
                            console.log('---');
                        }
                    }
                }
            }
        } catch(e) {}
    }
}
