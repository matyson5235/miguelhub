const fs = require('fs');

let content = fs.readFileSync('./src/data/tracks.ts', 'utf8');

// Replace any sequence of backslashes before a quote with just a single backslash
// If it's inside single quotes, e.g. Diddy\\'s -> Diddy\'s
// Or even simpler: let's replace all \\' with \'
while (content.includes("\\\\'")) {
    content = content.replace(/\\\\'/g, "\\'");
}

// But wait, what if someone had no backslash?
// Let's replace any word's with word\'s if it's inside a single quoted string
// The cleanest solution is: for every property value, if it's a string, normalize it
// Or we can convert single-quoted strings to use JSON.stringify if they have quotes!

fs.writeFileSync('./src/data/tracks.ts', content);
console.log('Cleaned double backslashes!');
