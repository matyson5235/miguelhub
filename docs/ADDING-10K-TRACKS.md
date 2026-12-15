# Scaling Miguelhub past 10,000 meme tracks

## Goal

Grow the catalog from **12,569 unique videos** to **25,000+** while keeping one rule absolute:

> Every track must be a meme/cringe song, a meme edit, or a version of one. No normal songs.

The first delivery is the dedicated **Misery × Neck Hurt** folder: **1,117 tracks** selected from
the existing vault, with `MISERY + (SLOWED) NECK HURT REMIX` by z7 at the top. The folder is an
overlay (`src/data/curated-folders.ts`), so no video is duplicated and the catalog keeps its
one-entry-per-video invariant.

The 10,000-track milestone was crossed with the bulk campaign described below; the catalog now holds
12,569 unique videos and every one of the 8,632 entries imported by the campaign passes the meme gate.

## Non-negotiables

1. **Meme-only gate.** A candidate needs a hard meme signal in its title/tags or must live in an
   intrinsically meme folder. `slowed`, `reverb`, `phonk`, and `funk` are not enough on their own.
2. **No rehosting.** Playback stays on YouTube embeds (`youtube-nocookie.com`). We store ids and
   metadata, never audio files.
3. **One entry per video.** Deduplicate by `youtubeId` globally, including curated overlays.
4. **Human review for edge cases.** Automated discovery proposes; the gate and a reviewer dispose.
5. **No hate speech or slurs.** The existing blocked-term list stays in force on top of the meme gate.

## Where the project is now

| Piece | Location | Notes |
| --- | --- | --- |
| Catalog | `src/data/tracks.ts` | 12,569 entries, eager import, 13 typed chunks of 1,000 |
| Curated overlay | `src/data/curated-folders.ts` | 1,117 ids for `misery-neck-hurt` |
| Folder metadata | `FOLDERS` in `src/data/tracks.ts` | 14 folders, 5 collections |
| Discovery | `scripts/discover-tracks.mjs` | YouTube search pages → `scripts/batches/*.json` |
| Bulk discovery | `scripts/discover-bulk.mjs` | subject × format matrix, paged results, resumable state |
| Campaign runner | `scripts/grow-catalog.mjs` | discovery rounds + import + overlay rebuild |
| Import | `scripts/import-batch.mjs` | dedupe + oEmbed + ticks-to-approve + re-chunked append |
| Review queue | `docs/misery-neck-hurt-review.md` | generated checklist; `[x]` rows are the approval |
| Meme policy | `scripts/lib/meme-policy.mjs` | shared accept/reject rules |
| Catalog reader | `scripts/lib/catalog-io.mjs` | parser + serializer shared by every script |
| Folder builder | `scripts/build-misery-neck-hurt-folder.mjs` | generates the overlay; `--check` fails when stale |
| Validator | `scripts/validate-meme-catalog.mjs` | report or `--strict` CI gate |
| Prune | `scripts/prune-offtopic.mjs` | re-run the gate and delete entries that now fail |
| Repair | `scripts/repair-catalog.mjs` | fix escaped quotes/newlines, collapse duplicate rows |
| Re-chunk | `scripts/split-catalog.mjs` | rewrite the catalog as fixed-size typed arrays |

Useful commands:

```bash
npm run catalog:build:mn         # rebuild the Misery × Neck Hurt overlay
npm run catalog:build:mn:check   # fail if the committed overlay is stale
npm run catalog:check            # staleness + strict folder gate (CI entry point)
npm run catalog:validate         # report every off-vibe entry
npm run catalog:validate:mn      # strict gate for the dedicated folder
npm run catalog:validate:strict  # strict gate for the whole catalog (goal state)
npm run catalog:discover -- --only misery-neck-hurt
npm run catalog:discover:bulk -- --only brainrot --max-queries 40 --pages 3
npm run catalog:import           # dry run + docs/tracks-review.md
npm run catalog:import -- --write
npm run catalog:prune -- --after 3937      # audit a fresh import
npm run catalog:prune -- --after 3937 --write
npm run catalog:grow -- --target 25000 --minutes 30
```

`catalog:grow` is the campaign loop: four discovery workers cover disjoint folder groups in
parallel, one importer pass appends everything that passes the gate, and the overlay is rebuilt.
It stops at `--target`, after `--minutes`, or when the query matrix is exhausted. Each worker keeps
its own `scripts/batches/.bulk-*.json` state file, so stopping and restarting never redoes a query.

### How the overlay file is laid out

`src/data/curated-folders.ts` is generated, never hand-edited. It is written in a stable order so a
diff always shows what actually changed:

1. the anchor video (`MISERY + (SLOWED) NECK HURT REMIX`) first;
2. one commented section per source folder, in `FOLDERS` order;
3. inside a section, highest vibe score first, then title;
4. a header with the folder id, total count, and per-folder counts.

The builder refuses to write if the selection drops below 100 tracks, if the anchor is missing, or
if the rendered file does not round-trip to exactly the selected ids.

Because the crate spans several source folders, collections can overlap: a `neck-hurt` track is
reachable from `funk-montagem` and from the crate in `meme-brainrot`. Collection counts are therefore
computed from unique track ids, and the folder filter honors overlay membership, so a chip's number
always equals the grid it opens. The folders view skips overlay folders so the same card never
renders twice on one page.

## Target architecture for 10k

The current single `tracks.ts` array does not scale to five figures. Split the catalog into
shards and load only what the active folder needs.

```
public/catalog/
  index.json                 # folders, counts, shard paths, generatedAt
  misery-neck-hurt/
    shard-000.json           # 500 tracks
    shard-001.json
  neck-hurt/
    shard-000.json
  ...
src/data/
  catalogIndex.ts            # typed loader for index.json
  curated-folders.ts         # overlays / editorial crates
```

Shard record:

```ts
interface CatalogTrack {
  id: string;
  title: string;
  artist: string;
  youtubeId: string;
  tags: string[];
  category: Category;
  durationSec?: number;
  addedAt: string;       // ISO date
  source: 'youtube-search' | 'channel' | 'playlist' | 'phonkhub' | 'manual';
  vibeScore: number;     // policy score at import time
  review: 'auto' | 'reviewed';
}
```

Rules:

- **500 tracks per shard.** Folder pages fetch only their shards on demand.
- **Index is tiny.** `index.json` carries counts and paths, so folder chips render without loading
  every track.
- **Search.** Build a per-folder token index at build time (title + artist + tags). At 10k entries
  this stays well under 1 MB gzipped; load it lazily with the folder.
- **Rendering.** Keep the current 48-at-a-time pagination, then add windowing
  (`@tanstack/react-virtual` or an equivalent) if a single folder exceeds ~1,000 rows.
- **Compatibility.** Rooms, favorites, and the synthetic 360-variant deck keep their current ids;
  catalog shards only feed the real-track grid.
- **Build step.** `scripts/build-catalog-index.mjs` validates shards, recomputes counts, and writes
  `index.json`; deploy fails on duplicate ids, duplicate videos, or policy failures.

## The meme-only gate

Implemented in `scripts/lib/meme-policy.mjs` and enforced by both the importer and the validator.

### Accept when

- title, artist, or tags contain a **hard meme signal** such as:
  `misery`, `pupsies`, `neck hurt`, `mango funk`, `miguel`, `diddy`, `blud`, `brainrot`,
  `tralalero`, `bombardiro`, `tung tung sahur`, `skibidi`, `goofy`, `trollge`, `sigma`, `ohio`,
  `meme`, `mashup`, `verity`, `ggez`, `charlie's inferno`, `fnaf`, `among us`, `roblox`,
  `minecraft`, `gacha`, `hoodtrap`, `netanyahu`, `hava nagila`, `rap battle`; **or**
- the category is intrinsically meme: `misery`, `neck-hurt`, `misery-neck-hurt`, `diddy`, `miguel`,
  `brainrot`, `italian-brainrot`, `meme-district`, `mashups`, `rap-battles`, `hava-netanyahu`,
  `patriot-warriors`.

### Reject when

- the title, artist, or tags match a normal-content term: `podcast`, `audiobook`, `sermon`,
  `lecture`, `documentary`, `study music`, `sleep music`, `white noise`, `asmr`, `meditation`,
  `full album`, `top 40`, `tutorial`, `how to`, `unboxing`, `gameplay`, `movie trailer`,
  `sports highlights`, `stock market`, `cooking recipe`, `soundtrack`, `film score`, `type beat`,
  `bench press`, `gym`, and the normal songs that collide with the crate's words
  (`paramore`, `misery business`, `i miss the misery`, `jaydes`, `the beatles`, `daniel bortz`); **or**
- the entry is a **bare `misery`** — the word appears but nothing else names the meme
  (`pupsies`, `neck hurt`, `cpr`, `reese`, `misery x …`, `hardtekk`, `funk`, `8d`, `slowed`,
  `remix`, …). This is what keeps `Rossi. - Misery (Extended Mix)` and
  `Misery (Boss Battle) - Yakuza 0 OST` out; **or**
- a `maroon 5` entry is not a mashup (`Misery x CPR` is source material for the meme, the original
  upload is not); **or**
- there is no meme signal and the folder is not intrinsically meme (`phonk` and `slowed` are the
  two folders where this matters); **or**
- the metadata is broken — a title, artist, or tag containing `U+FFFD` (the scraper mangled the
  encoding) is rejected as `broken-encoding` instead of being stored as garbage.

The curated folder runs the same gate at build time, so a legacy entry that predates the policy
cannot leak into the crate: `npm run catalog:build:mn` lists what it skipped and why.

### Scoring

`score = hard signals + intrinsic-folder bonus + version bonus`

- `score >= 3` → auto-accept
- `score 1–2` → review queue
- `score 0` → reject

Version markers (`slowed`, `reverb`, `sped up`, `nightcore`, `1 hour`, `loop`, `remix`, `mashup`)
only add points after a meme signal has matched. They never substitute for one.

### Examples

| Candidate | Category | Verdict |
| --- | --- | --- |
| `MISERY + (SLOWED) NECK HURT REMIX` — z7 | neck-hurt | accept (misery + neck hurt + slowed + remix) |
| `pupsies - misery. (Slowed + Reverb)` | misery | accept |
| `MONTAGEM NECK HURT MANGO FUNK (Super Slowed)` | neck-hurt | accept |
| `DIDDY BLUD FUNK (Ultra Slowed)` | diddy | accept |
| `Taylor Swift - Anti-Hero (Slowed + Reverb)` | slowed | reject: no meme signal |
| `Brazilian Phonk Mix 2026` | phonk | reject: no meme signal |
| `Study Music for Focus` | slowed | reject: normal-content term |
| `Paramore - Misery Business (8D)` | misery | reject: normal song that shares the word |
| `Rossi. - Misery (Extended Mix)` | misery | reject: bare misery |
| `Maroon 5 - Misery (Official Video)` | misery | reject: original, not the meme |
| `Maroon 5, CupcakKe - Misery x CPR (Remix)` | misery | accept: meme mashup |
| `Why Does My Neck Hurt After Bench Press?` | neck-hurt | reject: fitness video |

`--allow-off-vibe` exists for an administrator importing a track whose title is unusual, but it does
**not** bypass the normal-content blocklist. Any use is logged in the review checklist.

## Acquisition plan

### Sources

1. **YouTube search** (existing scraper or Data API v3). Primary source.
2. **Seed channels** that already post meme audio: VHM4D, pupsies, DJ RZZFK, Cytrena, RioX,
   DJ Big Lester, SL33PYX, Tyler Brooker, and the channels behind the current catalog.
3. **Seed playlists** for compilations and 1-hour loops.
4. **phonkhub.online sync** (`scripts/sync-phonkhub.mjs`) as a secondary feed.
5. **Manual submissions** from the community, still passing the same gate.

### Query matrix

Generate queries as `subject × format × genre` instead of hand-writing them.

- **Subjects (40+):** misery, pupsies, neck hurt, mango funk, miguel, diddy blud, nice try diddy,
  tralalero, bombardiro, bombardino, tung tung sahur, capuccino assassino, brr brr patapim,
  chimpanzini bananini, skibidi, goofy ahh, trollge, trollface, sigma, ohio, verity, ggez,
  charlie's inferno, fnaf, among us, fortnite, roblox, minecraft, gacha, hoodtrap,
  hava nagila, netanyahu, patriot warriors, rap battle, grimace shake, griddy, rizz,
  sus, amogus, low taper fade, …
- **Formats (20+):** slowed, super slowed, ultra slowed, reverb, sped up, nightcore, daycore,
  1 hour, 10 hours, loop, remix, mashup, extended, instrumental, cover, 8D, bass boosted,
  tiktok version, edit, hardtekk, hardstyle, phonk, funk, jersey club.
- **Genres:** phonk, funk, montagem, hardtekk, hardstyle, jersey, brazilian funk, drift phonk.

That yields thousands of queries. Run 20–40 per day per folder wave, not all at once.

### Quota math

YouTube Data API v3 `search.list` costs **100 units** per call. The default quota is
**10,000 units/day**, so 100 searches/day. With `maxResults=50`, that is up to 5,000 candidates/day
before dedupe. Realistic unique yield after dedupe is 300–800/day. Ten thousand unique videos is a
**2–4 week run** with one daily job, or faster with several API keys/projects.

The page scraper in `discover-tracks.mjs` has no quota cost but returns roughly 20 results per query
and needs a 2–3 second delay. It is the reliable fallback when the API key is unavailable.

## Pipeline stages

```
discover → normalize → meme gate → dedupe → link check → review → shard write → index rebuild → deploy
```

1. **Discover** — query matrix, channels, playlists; write `scripts/batches/<folder>.json`.
2. **Normalize** — trim titles, lowercase tags, infer `slowed`/`remix`/`1 hour`, slug ids.
3. **Meme gate** — `evaluateTrack()`; reject normal-content and no-signal candidates.
4. **Dedupe** — by `youtubeId` globally and by a normalized title key; keep the earliest/best copy.
5. **Link check** — YouTube oEmbed with concurrency 5 and retries; drop dead/private videos.
6. **Review** — the dry run writes a checklist; a human ticks the rows to approve. `--write` imports
   only `[x]` rows and refuses to run when nothing is ticked (`--all` bypasses for scripted runs).
7. **Shard write** — append to the folder's current shard; roll to a new shard at 500.
8. **Index rebuild** — recompute counts, search tokens, and shard paths.
9. **Deploy** — CI runs `catalog:validate:strict`, tests, typecheck, build.

The importer appends to `tracks.ts` and immediately re-chunks the arrays, so the file stays valid
TypeScript at any size. A separate JSON shard reader is still the next step for lazy loading; until
then, keep batches under ~20k lines and use `--no-verify` for dry runs.

## App work required

| Milestone | Work |
| --- | --- |
| 3,000 | Shard reader + `index.json`; folder counts from index |
| 5,000 | Lazy folder loading; per-folder search index; keep 48-row pagination |
| 10,000 | Windowing for 1k+ folders; precomputed tag facets; skeleton/loading states |
| 10,000+ | Scheduled link-rot job; "recently added" and "random meme" entry points |
| 12,569 (current) | Catalog is chunked and gate-clean; next is lazy loading for the rendered list |

Performance budgets at 10k:

- Initial JS bundle: no growth beyond +80 KB gzipped (catalog data is fetched separately).
- Folder open: < 300 ms on a mid-range phone.
- Search keystroke: < 50 ms with the per-folder index.
- Lighthouse desktop performance: >= 90; LCP < 2.5 s.

## QA and acceptance criteria

Run on every catalog change:

```bash
npm run catalog:validate:mn     # hard gate for the dedicated folder
npm run catalog:validate        # report for legacy folders
npm test
npm run typecheck
npm run build
```

Release criteria for 10k:

- **0** off-vibe tracks in the strict scope (dedicated folder and every new shard).
- **< 0.5%** duplicate `youtubeId`s.
- **< 2%** dead/private embeds in a 500-track random sample.
- **100%** of sampled tracks (200 random) are meme/cringe or a version of one.
- No hate speech or slurs in title/artist/tags.
- Folder pages render 500 rows without dropped frames; search stays under 50 ms.
- Favorites, rooms, and the synthetic deck still work.

Weekly ops:

- Re-check 1,000 random video ids with oEmbed; quarantine dead ones.
- Review the 1–2 score lane and 5% of auto-accepted imports.
- Export a CSV of new additions by folder for a human spot-check.
- Re-run the query matrix with new meme subjects; retire dead queries.

## Milestones

| Milestone | Target | Main work | Exit test |
| --- | --- | --- | --- |
| M0 (done) | 1,117 in the dedicated folder | Overlay + meme gate + validator | `catalog:validate:mn` passes |
| M1 (done) | 1,000 in the dedicated folder | Bulk discovery + review | 100% policy pass, < 2% dead |
| M2 (done) | 3,000 total new | Bulk discovery + dedupe | build/tests green |
| M3 (done) | 6,000 total new | Campaign loop + prune | folder opens instantly |
| M4 (done) | 10,000+ total new | Campaign loop + re-chunking | 12,569 entries, all unique |
| M5 (next) | 25,000 total | wider subject matrix, community submissions | same gate, no regressions |
| M6 (stretch) | 50,000 total | lazy shards, search index | build/tests green at scale |

## Writer invariants (learned at 12k)

Two failures only show up once the catalog is large; both are now enforced in code.

1. **Escape the backslash, not just the quote.** A title or artist ending in `\` escapes the closing
   quote of a single-quoted string. TypeScript reports an unterminated string, and the catalog
   reader silently skips the row, so the next import appends the same video again. The serializer
   now escapes `\`, `'`, `\r`, `\n`, and `\t` (`escapeSource` in `scripts/lib/catalog-io.mjs`).
   `npm run catalog:repair` fixes rows written by the old path and collapses duplicates.
2. **Chunk the arrays.** TypeScript refuses one enormous array literal (TS2590). The catalog is
   written as `CATALOG_A`, `CATALOG_B`, … with 1,000 entries each plus one flattened `TRACKS`
   export. `appendToCatalog` re-chunks on every write, and `npm run catalog:split` does it by hand.

A newline inside a title is handled by folding the continuation lines back into the value as `\n`.
`npm run catalog:prune -- --after N` lists any fresh entry that the current gate would reject, so a
policy change can be applied retroactively without touching legacy rows.

## Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| YouTube API quota or scraping changes | Keep both paths; cache results; fall back to manual batches |
| Copyright / DMCA | Embed-only playback, no downloads, takedown contact in legal pages |
| "Normal song" creep | Hard gate at import + CI + weekly sample audit; `phonk`/`slowed` never intrinsic |
| Slop dilution | Score-based auto-accept only; manual lane for weak signals; folder-level quotas |
| Bundle size | JSON shards fetched on demand; index and search tokens lazy-loaded |
| Dead embeds | oEmbed scan, quarantine list, periodic re-check |
| Moderation | Blocked terms remain; report/takedown path; no hate content |

## Rollback

Catalog data is additive and shard-scoped. To roll back a bad import:

1. Remove the shard file or the appended entries.
2. Rebuild `index.json`.
3. Re-run `catalog:validate:strict` and the app tests.
4. Deploy. Favorites for removed ids become inert but do not break the app.
