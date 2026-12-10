const fs = require('fs');

const content = fs.readFileSync('./src/data/tracks.ts', 'utf8');

// Extract the TRACKS array text
const startStr = 'export const TRACKS: Track[] = [';
const startIndex = content.indexOf(startStr);
if (startIndex === -1) {
  console.error('Could not find start of TRACKS array');
  process.exit(1);
}

const tracksText = content.substring(startIndex + startStr.length - 1); // include '['

try {
  // Use Function constructor to evaluate array literal
  const getTracks = new Function('return ' + tracksText + ';');
  const tracks = getTracks();
  console.log('Successfully evaluated ' + tracks.length + ' tracks!');

  let invalid = 0;
  tracks.forEach((t, i) => {
    if (!t.id || !t.title || !t.artist || !t.youtubeId || !t.tags || !t.category) {
      console.log(`Track ${i} is missing fields:`, t);
      invalid++;
    }
  });
  if (invalid === 0) {
    console.log('ALL TRACKS ARE VALID!');
  }
} catch (err) {
  console.error('Syntax / Eval Error:', err.message);
  
  // Find where syntax error might be occurring by parsing chunk by chunk or using a line-by-line approach
}
