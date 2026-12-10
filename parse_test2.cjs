const fs = require('fs');

const content = fs.readFileSync('./src/data/tracks.ts', 'utf8');

const match = content.match(/export const TRACKS: Track\[\] = (\[[\s\S]*\]);/);
const arrayContent = match[1];

const lines = arrayContent.split('\n');
let objectBuffer = '';
let inObject = false;
let objectStartLine = 0;

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fileLine = i + 35;
    
    if (line.trim() === '{') {
        inObject = true;
        objectBuffer = '{\n';
        objectStartLine = fileLine;
    } else if (inObject) {
        if (line.trim() === '},' || line.trim() === '}') {
            objectBuffer += '}';
            inObject = false;
            
            try {
                new Function('return ' + objectBuffer)();
            } catch (e) {
                console.error(`Invalid object at line ${objectStartLine} - ${fileLine}:`, e.message);
                console.log(objectBuffer);
                process.exit(1);
            }
        } else {
            objectBuffer += line + '\n';
        }
    }
}

console.log('All individual objects parsed cleanly!');
