const fs = require('fs');

let content = fs.readFileSync('./src/data/tracks.ts', 'utf8');

// 1. Fix unescaped single quotes inside single-quoted strings for titles/artists like Diddy's
// Match title: '...' or artist: '...' where there are inner unescaped single quotes
// e.g. title: 'Havexy Diddy's Car 1' -> title: "Havexy Diddy's Car 1" or escaping it
content = content.replace(/title:\s*'([^'\r\n]*'[^'\r\n]*)'/g, (match, p1) => {
  // If it contains a single quote, let's wrap in double quotes or escape it
  const escaped = p1.replace(/'/g, "\\'");
  return `title: '${escaped}'`;
});

content = content.replace(/artist:\s*'([^'\r\n]*'[^'\r\n]*)'/g, (match, p1) => {
  const escaped = p1.replace(/'/g, "\\'");
  return `artist: '${escaped}'`;
});

// Specifically fix "Havexy Diddy's Car" patterns:
content = content.replace(/title:\s*'Havexy Diddy's Car/g, "title: 'Havexy Diddy\\'s Car");

// 2. Ensure every property line inside objects ends with appropriate comma
// Check category lines: category: '...' should have a trailing comma inside objects
content = content.replace(/category:\s*'([^']+)'(?!\s*,)/g, "category: '$1',");

// 3. Ensure every closing brace of an object in the array except possibly the last one has a comma after it:
// `}\n  {` or `}\n,` -> `},\n  {`
content = content.replace(/\}\s*\n\s*\{/g, '},\n  {');

fs.writeFileSync('./src/data/tracks.ts', content);
console.log('Applied automated fixes to tracks.ts!');
