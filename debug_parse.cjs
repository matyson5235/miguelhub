const fs = require('fs');
const content = fs.readFileSync('./src/data/tracks.ts', 'utf8');

const lines = content.split('\n');
console.log('Total lines:', lines.length);

// Let's scan lines between line 35 and end
let currentObjectLines = [];
let inObject = false;
let objectStartLine = 0;

for (let i = 34; i < lines.length; i++) {
  const line = lines[i];
  if (line.trim() === '{') {
    inObject = true;
    objectStartLine = i + 1;
    currentObjectLines = ['{'];
  } else if (inObject) {
    currentObjectLines.push(line);
    if (line.trim() === '},' || line.trim() === '}') {
      inObject = false;
      const objStr = currentObjectLines.join('\n').replace(/,(\s*[\}\]])/g, '$1'); // trim trailing commas
      try {
        new Function('return ' + objStr)();
      } catch (err) {
        console.error(`Error in object starting at line ${objectStartLine}:`, err.message);
        console.log(objStr);
      }
    }
  }
}
