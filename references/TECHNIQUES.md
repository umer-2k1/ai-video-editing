# Reusable Techniques

A catalog of single, specific editing moves spotted in reference reels,
each one named so it can be asked for by name later ("use the silhouette
flash on this one"). This is different from `STYLE_GUIDE.md`, which covers
whole-video patterns. A technique here is one move, a few frames long,
pinned to a timestamp in a named source reel.

Add a new entry whenever a specific moment is pointed out as "I like this,
use it." Give it a short, plain name, say exactly where it came from, and
a reproducible recipe for FFmpeg/Hyperframes. Tag it so it is easy to find.

---

## Silhouette strobe-flash intro

- **Source:** `references/reels/claude-code-se-video-editing-setup_gk0I3wyif5s.mp4`, 0.00 to 0.20s
- **Tags:** hook, flash, strobe, reveal, cold-open

**What it looks like.** The real shot plays from frame 0 (mid-gesture,
already in motion). At 0.04s, one single frame cuts to a solid white
silhouette cut-out of the same pose on a black background, then cuts
straight back to the real shot. The same single-frame flash repeats once
more at 0.16s. Two flashes, each one frame (~0.04s) long, inside the first
0.2 seconds. It reads as a quick strobe or glitch, not a slow reveal and
not a crossfade/dissolve. There is no gradual fade either way; every cut
here is a hard cut.

**Why it works.** It is a pattern interrupt in the first fraction of a
second, when the thumb is still moving on the scroll. It costs almost no
screen time (0.2s total) so it never slows the hook down.

**Sound effect — confirmed, not guessed.** Checked the actual audio
(energy measured in 10ms windows, not just inferred from the picture).
Near-silence for the first 0.03s, then a sharp jump at exactly 0.04s —
lined up with the first flash frame — rising to a peak around 0.12s, then
a steady decay back to normal speech level by about 0.22–0.25s. No sharp
click transient; one continuous swelling burst across both flashes. That
shape (fast attack, ~180ms body, no hard click) reads as a short whoosh or
glitch-riser under the flash, not a simple pop. The exact SFX file used is
not known — source a short (150–200ms) whoosh/glitch-riser (Pixabay or
similar) to pair with the flash when reproducing this.

**How to reproduce:**
1. Take the real clip's first ~0.3s.
2. Make a silhouette of the subject for that span: a solid white (or an
   accent color) cut-out on black, matching the pose. Use a matting/
   background-removal tool on one or two source frames near 0.04s and
   0.16s (an AI background remover works; a rotoscope mask works too).
3. In the timeline, insert the silhouette frame as a single-frame
   hard-cut insert at ~0.04s, back to the real footage immediately after,
   then repeat the insert at ~0.16s. Do not crossfade or ease either cut.
4. Keep each flash to one or two frames. Longer than that and it stops
   reading as a strobe and starts reading as a mistake.
5. Lay a short whoosh/glitch-riser SFX under the flash, starting at 0.04s,
   tailing off by ~0.22s. Keep it under the voice level — it is a texture,
   not the focus.

**Use when:** a bold, attention-grabbing cold open. Pairs well with a hook
that states the stake in the first sentence (see `STYLE_GUIDE.md` §2).

**Avoid:** using it on every video — it is a punctuation mark, not a
default open. Keep it for videos that want a harder, more energetic start.
