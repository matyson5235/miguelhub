import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tracksPath = path.resolve(__dirname, '../src/data/tracks.ts');

const BLOCKED_TERMS = ['nigg', 'kike', 'faggot', 'chink', 'spic', 'tranny', 'good goy'];

function isSafeTitle(title) {
  const low = title.toLowerCase();
  return !BLOCKED_TERMS.some((term) => low.includes(term));
}

function slugify(str) {
  return (
    str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 42) || 'track'
  );
}

async function fetchPhonkHubTracks() {
  const res = await fetch('https://phonkhub.online/api/home');
  if (!res.ok) {
    throw new Error(`Failed to fetch phonkhub.online/api/home: HTTP ${res.status}`);
  }
  const data = await res.json();
  const list = Array.isArray(data?.tracks) ? data.tracks : [];

  return list
    .filter((t) => t?.youtube_id && isSafeTitle(`${t.title || ''} ${t.artist || ''}`))
    .map((t) => ({
      title: String(t.title || `Phonk Track ${t.youtube_id}`).trim(),
      artist: String(t.artist || 'PhonkHub').trim(),
      youtubeId: String(t.youtube_id).trim(),
    }));
}

async function main() {
  let content = fs.readFileSync(tracksPath, 'utf8');
  const existingYtIds = new Set([...content.matchAll(/youtubeId:\s*'([^']+)'/g)].map((m) => m[1]));
  const existingIds = new Set([...content.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]));

  const discovered = await fetchPhonkHubTracks();
  const toAdd = discovered.filter((t) => !existingYtIds.has(t.youtubeId));

  if (toAdd.length === 0) {
    console.log(`No new tracks found on phonkhub.online (${discovered.length} checked).`);
    return;
  }

  const esc = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const newEntries = toAdd.map((t) => {
    let id = slugify(t.title);
    if (existingIds.has(id)) {
      id = `${id}-${t.youtubeId.slice(0, 4).toLowerCase()}`;
    }
    existingIds.add(id);

    const low = t.title.toLowerCase();
    const tags = ['phonk', 'phonkhub'];
    if (low.includes('hardtekk')) tags.push('hardtekk');
    if (low.includes('jumpstyle')) tags.push('jumpstyle');
    if (low.includes('slowed')) tags.push('slowed');
    if (low.includes('montagem')) tags.push('montagem');

    return `  {
    id: '${esc(id)}',
    title: '${esc(t.title)}',
    artist: '${esc(t.artist)}',
    youtubeId: '${esc(t.youtubeId)}',
    tags: [${[...new Set(tags)].slice(0, 4).map((tag) => `'${esc(tag)}'`).join(', ')}],
    category: 'phonk',
  },`;
  });

  content = content.replace(/\];\s*$/, `${newEntries.join('\n')}\n];\n`);
  fs.writeFileSync(tracksPath, content, 'utf8');
  console.log(`Added ${toAdd.length} new tracks from phonkhub.online.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
