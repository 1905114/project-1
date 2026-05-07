const fs = require('fs');
const path = require('path');

const brainDir = 'C:\\Users\\Dell\\.gemini\\antigravity\\brain';
const convDirs = fs.readdirSync(brainDir);

let latestWrite = null;

for (const convId of convDirs) {
    const logFile = path.join(brainDir, convId, '.system_generated', 'logs', 'overview.txt');
    if (!fs.existsSync(logFile)) continue;
    
    const text = fs.readFileSync(logFile, 'utf8');
    const lines = text.split('\n');
    for (const line of lines) {
        if (!line.includes('write_to_file') || !line.includes('services.ts')) continue;
        try {
            const obj = JSON.parse(line);
            if (obj.tool_calls) {
                for (const tc of obj.tool_calls) {
                    if (tc.name === 'write_to_file' && tc.args && tc.args.TargetFile && tc.args.TargetFile.includes('services.ts')) {
                        const date = new Date(obj.created_at);
                        if (!latestWrite || date > latestWrite.date) {
                            latestWrite = {
                                date: date,
                                content: tc.args.CodeContent,
                                conv: convId,
                                step: obj.step_index
                            };
                        }
                    }
                }
            }
        } catch(e) {}
    }
}

if (latestWrite) {
    console.log(`LATEST WRITE FOUND: ${latestWrite.date.toISOString()} (Conv: ${latestWrite.conv}, Step: ${latestWrite.step})`);
    console.log('--- START ---');
    console.log(latestWrite.content.substring(0, 1000));
    console.log('--- END ---');
    console.log(latestWrite.content.substring(latestWrite.content.length - 1000));
    fs.writeFileSync('scratch/recovered_services_latest.ts', latestWrite.content, 'utf8');
} else {
    console.log('No write_to_file found for services.ts');
}
