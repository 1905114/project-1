const fs = require('fs');

// Check all conversation logs for write_to_file with page.tsx
const brainDir = 'C:\\Users\\Dell\\.gemini\\antigravity\\brain';
const convDirs = fs.readdirSync(brainDir);

let allWrites = [];

for (const convId of convDirs) {
    const logFile = `${brainDir}\\${convId}\\.system_generated\\logs\\overview.txt`;
    if (!fs.existsSync(logFile)) continue;
    
    const logText = fs.readFileSync(logFile, 'utf8');
    const lines = logText.split('\n');
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!line.includes('write_to_file')) continue;
        if (!line.includes('slug')) continue;
        
        try {
            const obj = JSON.parse(line);
            if (obj.tool_calls) {
                for (const tc of obj.tool_calls) {
                    if (tc.name === 'write_to_file' && tc.args) {
                        let codeContent = tc.args.CodeContent || '';
                        // Try to parse as JSON string
                        try { codeContent = JSON.parse(codeContent); } catch(e) {}
                        
                        if (codeContent.length > 100) {
                            allWrites.push({
                                conv: convId,
                                step: obj.step_index,
                                date: obj.created_at,
                                len: codeContent.length,
                                preview: codeContent.substring(0, 200)
                            });
                        }
                    }
                }
            }
        } catch(e) {}
    }
}

console.log(`Found ${allWrites.length} write_to_file calls across all conversations:`);
allWrites.sort((a, b) => b.len - a.len);
for (const w of allWrites) {
    console.log(`\n[${w.conv}] Step ${w.step} | ${w.date} | ${w.len} chars`);
    console.log(`Preview: ${w.preview.substring(0, 150)}...`);
}
