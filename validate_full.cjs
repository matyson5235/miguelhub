const fs = require('fs');
const content = fs.readFileSync('./src/data/tracks.ts', 'utf8');

// Find the start of the TRACKS array
const startMarker = 'export const TRACKS: Track[] = [';
const startIndex = content.indexOf(startMarker);
if (startIndex === -1) {
    console.error('Marker not found');
    process.exit(1);
}

// Extract from [ to the end
let tracksCode = content.substring(startIndex + startMarker.length - 1);

// Try to evaluate it
try {
    const tracks = eval(tracksCode);
    console.log(`SUCCESS! Parsed ${tracks.length} tracks.`);
} catch (e) {
    console.error('EVAL ERROR:', e.message);
    
    // Attempt to locate line number in original file
    // e.message might contain line info or we can narrow it down
    
    // Narrowing down: check chunks of tracks
    const lines = tracksCode.split('\n');
    let currentChunk = '[';
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        currentChunk += '\n' + line;
        if (line.trim() === '},' || line.trim() === '}') {
            try {
                eval(currentChunk + (line.trim() === '},' ? ']' : '}]'));
            } catch (err) {
                const originalLineNum = 35 + i;
                console.error(`Error around line ${originalLineNum}: ${err.message}`);
                console.log('Line content:', line);
                // process.exit(1); 
            }
        }
    }
}
