const fs = require('fs');
const path = require('path');

const brainDir = 'C:\\Users\\Dell\\.gemini\\antigravity\\brain';
const convDirs = fs.readdirSync(brainDir);

let writes = [];

for (const convId of convDirs) {
    const logFile = path.join(brainDir, convId, '.system_generated', 'logs', 'overview.txt');
    if (!fs.existsSync(logFile)) continue;
    
    const text = fs.readFileSync(logFile, 'utf8');
    const lines = text.split('\n');
    for (const line of lines) {
        if (!line.includes('write_to_file') || !line.includes('page.tsx')) continue;
        try {
            const obj = JSON.parse(line);
            if (obj.tool_calls) {
                for (const tc of obj.tool_calls) {
                    if (tc.name === 'write_to_file' && tc.args && tc.args.TargetFile && tc.args.TargetFile.includes('page.tsx')) {
                        writes.push({
                            date: new Date(obj.created_at),
                            conv: convId,
                            step: obj.step_index,
                            len: tc.args.CodeContent.length,
                            content: tc.args.CodeContent
                        });
                    }
                }
            }
        } catch(e) {}
    }
}

writes.sort((a, b) => b.date - a.date);

for (const w of writes.slice(0, 10)) {
    console.log(`${w.date.toISOString()} | ${w.conv} | Step ${w.step} | Length: ${w.len}`);
}
