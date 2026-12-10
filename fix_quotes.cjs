const fs = require('fs');

let content = fs.readFileSync('./src/data/tracks.ts', 'utf8');

// Fix unescaped 's in tags like ['diddy's car']
content = content.replace(/tags:\s*\[(.*?)\]/g, (match, inner) => {
    // If it has 'diddy's car', fix it
    const fixedInner = inner.replace(/(\w+)'(\w+)/g, "$1\\'$2");
    return `tags: [${fixedInner}]`;
});

// Also check title and artist just in case
content = content.replace(/title:\s*'(.*?)',/g, (match, inner) => {
    const fixedInner = inner.replace(/(\w+)'(\w+)/g, "$1\\'$2");
    return `title: '${fixedInner}',`;
});

content = content.replace(/artist:\s*'(.*?)',/g, (match, inner) => {
    const fixedInner = inner.replace(/(\w+)'(\w+)/g, "$1\\'$2");
    return `artist: '${fixedInner}',`;
});

fs.writeFileSync('./src/data/tracks.ts', content);
console.log('Fixed quotes in tags, title, artist!');
