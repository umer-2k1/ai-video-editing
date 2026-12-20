# Motion Graphics Library

A card gallery of the best editing moments kept across projects — motion
graphics, transitions, B-roll treatments, anything worth reusing as a
style reference. Not whole videos: just the specific good part.

## Run it

```
pnpm install
pnpm run dev
```

## How a card gets added

After a video is edited and exported, and the user is satisfied with the
result, ask which specific parts were the best — a transition, a zoom, a
caption animation, a B-roll choice. For each one confirmed:

1. Trim just that segment from the final export with FFmpeg into
   `clips/<id>.mp4` (gitignored, local-only — not pushed to GitHub).
2. Generate a thumbnail frame into `public/thumbnails/<id>.jpg` (this one
   is small, it does get committed).
3. Add one entry to `src/data/cards.json`:

```json
{
  "id": "card-001",
  "title": "short human label",
  "type": "2D",
  "tags": ["zoom", "intro", "hook"],
  "sourceProject": "<raw videos/ project folder name>",
  "timestamp": "00:03-00:07",
  "note": "why this one is worth keeping",
  "thumbnail": "/thumbnails/card-001.jpg",
  "clip": "clips/card-001.mp4"
}
```

Never add the whole video. Only the specific part that was called out as
good.

## What's in git, what isn't

- Committed: this app's source, `src/data/cards.json`, `public/thumbnails/`.
- Not committed (`clips/` is gitignored): the actual clip files. They stay
  local, referenced by relative path from `cards.json`.
