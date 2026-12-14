# Batch folder

Put YouTube link batches here as `.json` files, one file per wave (for example
`mashups-01.json`). The importer reads every `.json` file in this folder.

## Format

You can send plain links with a category:

```json
[
  { "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ", "category": "mashups" },
  { "url": "https://youtu.be/aqz-KE-bpKQ", "category": "rap-battles" }
]
```

Or full entries, so the cards show the right text:

```json
{
  "tracks": [
    {
      "title": "Industry Baby x Everything",
      "artist": "luiii",
      "youtubeId": "dQw4w9WgXcQ",
      "category": "mashups",
      "tags": ["mashup", "industry baby"]
    }
  ]
}
```

`category` must be one of:

`miguel`, `neck-hurt`, `diddy`, `misery`, `italian-brainrot`, `brainrot`,
`meme-district`, `mashups`, `rap-battles`, `hava-netanyahu`,
`patriot-warriors`, `phonk`, `slowed`

## Steps

1. Drop the batch file in this folder.
2. `node scripts/import-batch.mjs` — checks the videos and writes
   `docs/tracks-review.md`.
3. Read the checklist and delete the rows you do not want.
4. `node scripts/import-batch.mjs --write` — appends the kept tracks.
5. `npm run build && npm test` and `node scripts/import-batch.mjs --verify-only`.
