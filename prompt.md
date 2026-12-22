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
  LEARNINGS.md       append-only log of corrections/preferences given so far
  assets/            downloaded assets used while editing (images, clips, news screenshots)
  raw videos/        one folder per project — THE live raw-footage location
  references/        music/, b-roll/, reels/ — inspiration only, never copied directly
    analysis/        one .md per reference reel — its editing style, broken down
    STYLE_GUIDE.md   combined patterns across all reference reels
    TECHNIQUES.md    named, reusable single moves ("use the X flash")
  rules/             reserved for later; empty for now, prompt.md is primary
  exports/           one subfolder per finished video (video, or _music + _no-music pair, + captions.txt) + EXPORTS_LOG.md (upload tracker)
  motion-library/    React app — card gallery of kept editing moments (see its README.md)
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
`(upload)` = ready, already uploaded or queued to upload. Once a video is
edited, approved and exported, `(edit)` gets dropped from the folder name
— see the Export step in the pipeline.

Created during editing, inside `raw videos/<project>/` (not inputs, these
are the pipeline's own output): `transcript.md`, `captions.txt`,
`learnings.txt`.

**Adding a new reference reel.** Drop it in `references/reels/`, named
`<creator>_<id>.mp4` (yt-dlp for downloads). Then analyze it the same way
as the others: scene cuts and pacing (ffmpeg), frame sheets (every 2s,
plus the first 3s close up at higher fps), transcript (local Whisper).
Write `references/analysis/<creator>_<id>.md` with the same sections as
the existing files, then update `references/STYLE_GUIDE.md` if the new
reel adds or changes a pattern. Intermediate files (frames, transcripts)
go to a scratch folder, not into `references/`.

**Naming a single technique.** When a specific moment in a reel is called
out as "I like this one, use it" — a transition, a flash, a prop gag, any
one move — do not just leave it buried in the analysis file. Check the
actual audio for a sound effect (measure the energy, do not guess from the
picture alone), then add a named entry to `references/TECHNIQUES.md`: what
it looks like, exact timestamps, the SFX if one is confirmed, and a
reproducible recipe. That name is then how it gets asked for again later.

## 3. The pipeline (per project)

1. **Read `context.txt` first — every project, before anything else.**
   Check the project's `raw videos/<project>/` folder for `context.txt`
   before doing anything else. It is optional and will not always be
   there, but when it is, read it in full before starting step 2. It can
   hold preferences, a reference to copy the style of, or any other
   instruction for that specific video — and it always wins over a default
   or a guess made anywhere else in this pipeline.
2. **Sync** — align phone/camera video with external mic audio. Output:
   `<name>_synced.mp4`. Expensive to redo (manual offset + drift correction)
   — never delete a `_synced.mp4` to save space, re-encode only with
   explicit approval.
3. **Draft transcript** — transcribe the synced video in full, with
   timestamps, before cutting anything. Save as `transcript.md` next to the
   footage, editable by hand.
   - Command (local, no upload): `~/.venvs/fw/bin/python -I tools/transcribe.py
     <synced.mp4> --model large-v3 --lang <en|ur|auto> --out <project folder>`.
     Use `--model medium.en --lang en` only for quick English-only passes.
     Writes `<name>.transcribe.json` and `.txt`; build `transcript.md` from them.
     The script defaults to `--lang ur`, so always pass `--lang` explicitly.
4. **Clean — approval gate, human-in-the-loop.** This step always needs a
   human to watch and approve — never auto-finish it.
   - Build a table from the draft transcript with every detail, not only the
     final cuts. One row per item, covering all of these: best takes,
     retakes, dead air, fillers, unnecessary pauses, cuts, removals, and
     anything skipped on purpose. Columns: timestamp, the line itself,
     category, decision (cut / keep / skip), recommendation, and the reason
     for that decision. For a repeated line, name which take is kept and why.
     Do not show only the selected cuts.
   - Every editing decision in the table must match what the preview cut
     actually does. If a decision is not in the table, it is not made.
   - Render a **preview cut**: the video with only the suggested cuts
     applied (a draft, not the final edit) — e.g. `<name>_preview-v1.mp4`.
     A table alone is not enough; the user needs to watch and listen to
     the actual result before deciding.
   - Show the table and the preview cut together. Nothing is final yet.
     Open the preview video on the user's Mac for them (`open <preview path>`),
     so they do not have to find it in the folder. Show the table in the reply.
   - The user watches, then either approves, or asks for changes and says
     exactly what to change.
   - On a change request: update the cut list, render a new preview
     (`_preview-v2.mp4`, and so on), show the updated table + new preview
     again. Repeat until the user approves — no limit on rounds.
   - Only on explicit approval: finalize as `<name>_clean.mp4`, update
     `transcript.md` to match, and delete the intermediate preview files
     to the Bin (never direct, per the deletion rule).
5. **Assets — no approval gate here, use judgment.** B-roll, music, and
   reference clips/screenshots are not needed on every video. This step
   does not stop to ask — decide by analysis, surface the decision later.
   - Use whatever `context.txt` said (step 1) or whatever was said at the
     start of the prompt first. Stated preferences (wants music, has a
     reference clip, etc.) always win.
   - Where nothing was stated, analyze the clean video and transcript
     (tone, pacing, topic) and decide what would actually help — do not
     stop to ask here.
   - Collect candidates only for what was decided — source + size, nothing
     downloaded yet. The decision and the candidate list both get shown,
     not asked, at the approval gate (step 8) — that is where the user can
     correct a wrong call, remove something, or add something missed.
6. **SFX & VFX — no approval gate here, use judgment.** Analyze the clean
   video (and the matching style in `references/STYLE_GUIDE.md`) to decide
   where sound effects and visual effects would actually help. Check
   `references/TECHNIQUES.md` for a named technique that fits this moment
   — and when `context.txt` or the user names one directly, use that one.
   - SFX examples: whoosh on a transition, pop/click when text lands, riser
     before a reveal, impact on a punchline, subtle UI clicks over a screen
     recording.
   - VFX examples: zoom punch, camera shake on an impact, glow or light
     leak, blur-in, highlight/circle on screen-recording details.
   - Pin each one to a timestamp and a reason. Only where the moment calls
     for it — not on every cut.
   - SFX must be copyright-free (Pixabay sound effects or similar). Collect
     candidates only — source + size, nothing downloaded yet. They join
     the batched asset list at the approval gate (step 8).
7. **Storyboard — the full scenario, timestamped.** This is how the user
   sees the whole video before a single frame is rendered. Not just a few
   sample frames — the complete timeline, so the whole video can be
   grasped from the storyboard alone. Base caption, layout and motion
   choices on `references/STYLE_GUIDE.md` (and `context.txt`, which wins).
   - **Primary format: `STORYBOARD_<name>.html`.** A real page, viewable in
     a browser — the timeline laid out visually, segment by segment:
     timestamp, what's on screen (A-roll/B-roll/screen recording), caption
     text + style shown as it will look, animation/zoom/pan noted, SFX/VFX
     at that moment, asset used (if any). Visual, not a plain table of text.
   - **`STORYBOARD_<name>.png`: an exported snapshot of that HTML** — a
     flat image version, for a quick look without opening the file. Export
     it from the HTML, do not design it separately.
   - The HTML is the source of truth; the PNG is just its snapshot.
8. **STOP — approval gate, human-in-the-loop.** Show the storyboard and the
   batched asset list (including SFX) together. Open for the user on their
   Mac, with `open <path>`: `STORYBOARD_<name>.html` and
   `STORYBOARD_<name>.png`. List the asset and SFX candidates in the reply.
   Nothing downloads, nothing renders, past this point without an
   explicit yes.
   - The user reviews, then either approves, or asks for specific changes.
   - On a change request: revise the storyboard and/or asset list, show
     the updated version again. Repeat until approved — no round limit,
     same loop as the Clean step.
9. **Render** — FFmpeg + Hyperframes (motion graphics/overlays/VFX), SFX
   mixed under the voice (never louder than speech), color grade
   (hue/saturation only — enough to look good, not heavy-handed).
   Goal: not too AI-looking, still attractive enough to hook a viewer.
   - **Background music, two versions.** Background music is on by
     default unless `context.txt` or the user says otherwise. Whenever the
     video has background music, render two files, not one:
     `<name>_music.mp4` and `<name>_no-music.mp4`. SFX stays in both — only
     the background music track differs between them.
   - **Optional overlay pass: Adam Digital `/effects` skill (talking-head
     only).** Use only for a talking-head video, and only when the approved
     storyboard asks for an effect this skill covers. It is trial-installed at
     `/tmp/reel-effects-trial`. The user runs its commands; Claude does not
     execute its code. Source audited, not run: https://github.com/adamgodigital/claude-reel-effects.
     Render its output as a separate file (`<name>_fx.mp4`) so the base
     `_music` / `_no-music` pair is never overwritten. Check the output
     before export, same as any render.
10. **Captions, metadata & learnings — mandatory, every video, no exception.**
   Once the user approves the final edit, before export. Show the captions
   in the reply: the Instagram caption, the 3 titles with the pick, and the
   description. Do not open `captions.txt`. Wait for approval of the
   captions too.
   - **`captions.txt`**, saved in the project folder. Use SEO best
     practices, and run it through the Humanizer skill. No em dashes
     anywhere in this file.
     - **Instagram:** the caption, ready to post.
     - **YouTube:** if it's a Short, 3 title options. Keep each one short,
       one line. Say which one you'd pick, and why, in one short line.
     - **YouTube description:** one SEO description.
     - **TikTok:** reuse the Instagram caption.
   - **`learnings.txt`**, saved in the project folder. Any correction or
     preference given specifically while editing this video, dated. This
     is in addition to `LEARNINGS.md` at the root, not instead of it — the
     same line goes in both: the per-video file for this project's own
     record, the global file so later sessions keep it.
11. **Export.** Once editing, captions and learnings are done:
    - **Final review gate.** Open the final render(s) on the user's Mac
      (`open <path>`), and the captions file if it has not been opened yet.
      Wait for an explicit yes before any export step below runs.
    - Create one folder inside `exports/`, named after the project (same
      name as its `raw videos/` folder, with `(edit)` dropped). Put the
      final video and `captions.txt` inside that folder together — never
      a bare video file loose in `exports/`.
    - If background music was used, put both `_music.mp4` and
      `_no-music.mp4` in that same folder — never only one.
    - Add one row to `exports/EXPORTS_LOG.md`. Note both files in it when
      there are two.
    - **Rename the raw project folder:** once the edit is approved and
      exported, drop `(edit)` from its name in `raw videos/`. It marked
      editing as pending; the editing is done.
12. **Library capture — after export, once the user is satisfied.** Only
   once editing is fully done and the user has confirmed they are happy
   with the final video: ask which specific parts were the best — a
   transition, a zoom, a caption animation, a B-roll choice, any standout
   moment. For each one confirmed, follow `motion-library/README.md`: trim
   just that segment, generate a thumbnail, add a card. Never add the
   whole video, only the specific good part.

## 4. Standing rules

- **Aspect ratio:** reels default to 9:16 vertical — this is the standard.
  Rare long-form uploads may use a different ratio; confirm the target
  platform before the storyboard step if the project is not a reel.
- **Captions / language:** default to English captions. Hinglish is fine
  when asked for, but English is the default most of the time. Never pure
  Devanagari Hindi script, never formal Urdu script.
- **Branding:** brand colors and assets live in `branding/` (copy of the BuildArc brand kit, kept inside this folder so the project can read it).
  Do not apply them the same way every time — vary the look, avoid making
  every video feel identical.
- **Editing intensity:** good color grading and clean cuts, not heavy
  AI-style effects. The video should still look shot by a person.
  Transitions and after-effects are fine where the cut actually calls for
  one (a hook, a scene change, a beat drop) — use them, just not on every
  single cut.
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
- **Local Whisper (faster-whisper), already downloaded:**
  - large-v3 (2.9 GB, main model):
    `~/.cache/huggingface/hub/models--Systran--faster-whisper-large-v3`
  - medium.en (1.5 GB, English only):
    `~/.cache/huggingface/hub/models--Systran--faster-whisper-medium.en`
  - Python that runs them: `~/.venvs/fw/bin/python`
- **Hyperframes** — motion graphics, overlays, titles.
- **FFmpeg** — sync, cut, color grade, final render.
- **Node** — already set up, backs the above tools.

## 6. Learnings

Moved to a separate file: `LEARNINGS.md`, in this same folder — append-only,
never edited here. When backing this up for a new account or session,
paste both files, not just this one.
