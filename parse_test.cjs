const fs = require('fs');

const content = fs.readFileSync('./src/data/tracks.ts', 'utf8');

// Get just the content inside TRACKS array [ ... ]
const match = content.match(/export const TRACKS: Track\[\] = (\[[\s\S]*\]);/);
if (!match) {
    console.error('Could not find TRACKS match');
    process.exit(1);
}

const arrayContent = match[1];

// Test parsing with JSON or Function
try {
    const fn = new Function('return ' + arrayContent);
    const result = fn();
    console.log(`Success! Array parsed with ${result.length} items.`);
} catch (e) {
    console.error('Parse error:', e.message);
    
    // Find the line number of error by evaluating line by line
    const lines = arrayContent.split('\n');
    let buffer = '';
    for (let i = 0; i < lines.length; i++) {
        buffer += lines[i] + '\n';
        // Try compiling current buffer plus a closing bracket
        try {
            new Function('return ' + buffer + (buffer.trim().endsWith(',') ? ']' : ',]'));
        } catch (err) {
            console.error(`Syntax error around line ${i + 35}:`, err.message);
            console.log('Problematic snippet:');
            console.log(lines.slice(Math.max(0, i - 5), i + 1).join('\n'));
            process.exit(1);
        }
    }
}
