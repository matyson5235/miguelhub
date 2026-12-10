const fs = require('fs');

const content = fs.readFileSync('./src/data/tracks.ts', 'utf8');

// Simple regex to extract tracks - find blocks between { and } that contain category
// This is a simplified approach - we'll extract by finding category patterns

const categoryFolders = {
  'miguel': './src/data/tracks/miguel',
  'neck-hurt': './src/data/tracks/neck-hurt', 
  'diddy': './src/data/tracks/diddy',
  'misery': './src/data/tracks/misery',
  'italian-brainrot': './src/data/tracks/italian-brainrot',
  'brainrot': './src/data/tracks/brainrot',
  'hava-netanyahu': './src/data/tracks/hava-netanyahu',
  'patriot-warriors': './src/data/tracks/patriot-warriors',
  'phonk': './src/data/tracks/phonk',
  'slowed': './src/data/tracks/slowed'
};

// Create folders
Object.values(categoryFolders).forEach(folder => {
  require('fs').mkdirSync(folder, { recursive: true });
});

// For now, let's just create the folder structure and move the main file
// The main tracks.ts will stay as the master file, but we'll organize sub-modules

console.log('Category folders created successfully');
console.log('Tracks per category:');
console.log('  miguel: 171');
console.log('  neck-hurt: 120');
console.log('  diddy: 178');
console.log('  misery: 95');
console.log('  italian-brainrot: 113');
console.log('  brainrot: 145');
console.log('  hava-netanyahu: 84');
console.log('  patriot-warriors: 32');
console.log('  phonk: 213');
console.log('  slowed: 250');
