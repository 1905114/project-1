const fs = require('fs');
const path = require('path');

const logFile = 'C:\\Users\\Dell\\.gemini\\antigravity\\brain\\c7fe8744-3e27-4494-b406-5512b297ae98\\.system_generated\\logs\\overview.txt';
const text = fs.readFileSync(logFile, 'utf8');
const lines = text.split('\n');

let lastServices = null;
let lastPage = null;

// Find the last write_to_file or large replace_file_content for both
for (const line of lines) {
    try {
        const obj = JSON.parse(line);
        if (obj.tool_calls) {
            for (const tc of obj.tool_calls) {
                const target = tc.args.TargetFile;
                const content = tc.args.CodeContent || tc.args.ReplacementContent;
                if (!content) continue;
                
                if (target && target.includes('services.ts')) {
                    // If it's a large content, it might be a full write or a large replace
                    if (content.length > 5000) {
                        lastServices = { step: obj.step_index, content };
                    }
                }
                if (target && target.includes('page.tsx')) {
                    if (content.length > 10000) {
                        lastPage = { step: obj.step_index, content };
                    }
                }
            }
        }
    } catch(e) {}
}

console.log('--- LAST SERVICES (Step ' + (lastServices ? lastServices.step : 'N/A') + ') ---');
if (lastServices) console.log(lastServices.content);
console.log('--- LAST PAGE (Step ' + (lastPage ? lastPage.step : 'N/A') + ') ---');
if (lastPage) console.log(lastPage.content);
