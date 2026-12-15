const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
async function searchOnce(query) {
  const url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query) + '&hl=en';
  const res = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9' }, signal: AbortSignal.timeout(25000) });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return await res.text();
}
function parseSearchPage(html) {
  const found = [];
  const seen = new Set();
  const re = /"videoRenderer":\{"videoId":"([A-Za-z0-9_-]{11})"/g;
  let match;
  while ((match = re.exec(html)) !== null) {
    const id = match[1];
    if (seen.has(id)) continue;
    seen.add(id);
    const window = html.slice(match.index, match.index + 4000);
    const t = window.match(/"text":"((?:[^"\\]|\\.)*)"/);
    const title = t ? t[1].replace(/\\"/g, '"').replace(/\\\\/g, '\\') : '';
    const channelMatch = window.match(/"ownerText":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/);
    const channel = channelMatch ? channelMatch[1].replace(/\\"/g, '"') : '';
    if (!title) continue;
    found.push({ youtubeId: id, title: title, artist: channel });
  }
  return found;
}
const queries = ['"EFN" "Lordus Ultrasus"', '"ERN" "Lordus Ultrasus"', 'Kirkified lordus ultrasus 67 EFN original', 'Kirkified lordus ultrasus 67 ERN original'];
for (const q of queries) {
  console.log('=== QUERY:', q);
  try {
    const html = await searchOnce(q);
    const results = parseSearchPage(html);
    for (const r of results.slice(0, 20)) {
      console.log(r.youtubeId, '|', r.title, '|', r.artist);
    }
  } catch (e) {
    console.log('ERR', e.message);
  }
  await new Promise(r => setTimeout(r, 3000));
}