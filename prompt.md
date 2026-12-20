# AI Editor — Master Context (backup / replication prompt)

**What this file is for:** this is not read automatically by any agent. It is
your backup. If you switch accounts, start a new session somewhere else, or
need to re-brief a fresh Claude from zero, paste this whole file as your
first message. It carries every rule and every learning so far — the new
session should behave exactly like one that has been doing this for months.

Update this file yourself, or ask Claude to add a line to it, any time you
give an instruction worth keeping. The "Learnings" section at the bottom is
append-only: never delete an old line from it, only add new ones.

---

## 1. Who I am, what I make

Content creator. Mostly short-form: Instagram Reels and YouTube Shorts.
Long-form video is rare. Primary spoken languages: English and Hinglish
(English + Urdu/Hindi mixed, written in Latin script — not Devanagari, and
not formal Urdu script).

## 2. Folder layout

```
AI Editor/
  prompt.md          this file — paste me into a new session
  AGENTS.md          auto-loaded rules for Claude Code sessions run here
  assets/            downloaded assets used while editing (images, clips, news screenshots)
  raw videos/        one folder per project — THE live raw-footage location
  references/        music/, b-roll/, reels/ — inspiration only, never copied directly
  rules/             reserved for later; empty for now, prompt.md is primary
  exports/           finished renders + EXPORTS_LOG.md (upload tracker)
```

Inside a `raw videos/<project>/` folder, expect any mix of:
- `*.MOV` / `*.MP4` — camera or phone video, A-roll
- `*.m4a` / `*.mp3` / `*.wav` — external mic audio, master audio, never delete
- `Screen Recording.mov` — optional, when a tutorial/demo needs a screen capture
- `context.txt` — optional. Free-form brief: preferences, "copy this part of
  that reference reel," inspiration notes. Not present in every folder — if
  it is missing, there is no special instruction for that video, ask before
  assuming anything.

Folder name suffixes already in use: `(edit)` = editing still pending,
`(upload)` = ready, already uploaded or queued to upload.

## 3. The pipeline (per project)

1. **Sync** — align phone/camera video with external mic audio. Output:
   `<name>_synced.mp4`. Expensive to redo (manual offset + drift correction)
   — never delete a `_synced.mp4` to save space, re-encode only with
   explicit approval.
2. **Draft transcript** — transcribe the synced video in full, with
   timestamps, before cutting anything. Save as `transcript.md` next to the
   footage, editable by hand.
3. **Clean — approval gate.** Using the draft transcript, list every filler
   word, dead pause, and repeated take as: timestamp, the line itself, and
   a recommendation (keep / cut, and for a repeated line, which take to
   keep and why). Show this whole list to the user first. **Do not cut
   anything before it is approved.** Once approved, cut exactly what was
   approved — nothing more. Output: `<name>_clean.mp4`, and `transcript.md`
   updated to match the final cut.
4. **Assets** — gather what the video needs: b-roll, copyright-free music
   (Pixabay), reference clips (Pinterest, yt-dlp), news/GitHub screenshots.
   Do not download anything yet — collect candidates with source + size,
   present the whole list at the storyboard step (step 6), approve as one
   batch there.
5. **Storyboard** — lay out every frame: animation, caption look, B-roll/
   A-roll pacing, face framing, zoom/zoom-out timing. Save as
   `STORYBOARD_<name>.png` or `.md`.
6. **STOP — approval gate.** Nothing downloads, nothing renders, past this
   point without an explicit yes. Review the storyboard, ask for changes,
   re-approve.
7. **Render** — FFmpeg + Hyperframes (motion graphics/overlays), color
   grade (hue/saturation only — enough to look good, not heavy-handed).
   Goal: not too AI-looking, still attractive enough to hook a viewer.
8. **Export** — final file goes to `exports/`, with one row added to
   `exports/EXPORTS_LOG.md`.

## 4. Standing rules

- **Captions / language:** default to English captions. Hinglish is fine
  when asked for, but English is the default most of the time. Never pure
  Devanagari Hindi script, never formal Urdu script.
- **Branding:** brand colors live in `buildArc/branding/BuildArc_Brand_Kit`.
  Do not apply them the same way every time — vary the look, avoid making
  every video feel identical.
- **Editing intensity:** good color grading and clean cuts, not heavy
  AI-style effects. The video should still look shot by a person.
- **Assets:** copyright-free music only (Pixabay or similar). B-roll
  references come from Pinterest / the `references/` folder for inspiration
  — never copy a reference 1:1, use it as a style guide only.
- **Deletion:** Bin only (`trash`), never permanent delete, never without
  stating path + size + count and getting a yes first. Full rule lives in
  `buildArc/AGENTS.md` — that file governs every session in this project,
  this prompt does not override it.
- **No off-limits paths.** Editing may read, move, and edit any video
  location, `video editing/raw videos` included — that restriction was
  removed so editing can actually happen. The deletion rule above still
  applies everywhere without exception: Bin only, never a direct
  unrecoverable delete. The live raw footage location for this workflow is
  `buildArc/AI Editor/raw videos`.

## 5. Tools

- **yt-dlp** — download reels/reference videos.
- **Wispr Flow** — transcription (also: the local `/watch` skill can do
  scene/pacing/hook analysis on reference reels once a Whisper API key is
  set in `~/.config/watch/.env`).
- **Hyperframes** — motion graphics, overlays, titles.
- **FFmpeg** — sync, cut, color grade, final render.
- **Node** — already set up, backs the above tools.

## 6. Learnings (append-only — never delete a line, only add)

<!-- Add one dated line per lesson/correction below this line. -->
