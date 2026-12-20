# Reference Style Guide

This guide combines the patterns from every reel in `references/reels/`.
The full breakdown of each reel is in `references/analysis/<creator>_<id>.md`.
Use this guide at the storyboard step. Take ideas from it. Do not copy any
creator 1:1. `context.txt` and the user's own words always win over this guide.

Last updated: 2026-12-20. It covers 10 reels.

## Reference index

| Reel | Type | Cuts/min | The one idea to take |
|---|---|---|---|
| claude-code-se-video-editing-setup_gk0I3wyif5s | Hinglish tutorial | 4.6 | UI mock on top, face below, captions on the seam |
| nateherkai_DdhR21VBfQH | Tool demo | 13.1 | "X in <60s" promise box; one signature colour |
| nateherkai_DgstiP4h5Lv | AI news | 4.8 | Phone films the real post on the monitor = proof |
| nateherkai_DhGkdBSvE12 | AI news + tests | ~27 | Stacked card layout; every number gets a data card |
| nick-saraev_Dd9gsWCTDFE | Tool roundup | 19.4 | Two caption fonts; model names type on |
| nick-saraev_DeHUaCoPFTV | AI news | 22.1 | Prop acts out the word; outline box slides between rows |
| nick-saraev_DhGAIhSh5Pq | Tool news | 11.6 | Fixed 3-zone layout with a section title per beat |
| nishantchahar.ai_DgceoEsB8sg | Listicle | 0.9 (animated) | Progress dots + one data card per item |
| nishantchahar.ai_DgfKPwThXqW | How-to explainer | 1.4 (animated) | Face for 5s, then animated checklist |
| unscripted.nishant_DfphpslBlgo | Story explainer | ~2.5 (animated) | Timeline ruler; torn-paper hook words |
| adamgodigital_DfcJAwUxqjB | Product demo (UI screen-recording) | ~10.3 | Halftone-paper cutout card; "comment X and I'll send" CTA |

The cuts/min numbers count hard cuts only. The animated reels have few
hard cuts, but a new element appears every 1–2s.

## 1. Pick the reel type first

Choose one template per video. The type sets the layout, the caption
system and the pace.

- **AI news / "X just dropped".** Hook: brand logo badge + "just dropped" +
  a number or "free". Show proof at once: the real post filmed on the
  monitor, or a proof clip in a card. Face-cam for reactions and the CTA.
- **Tool demo / tests.** Stacked card layout (headline top, proof clip in a
  rounded card, face at the bottom). A pill label above each test ("Test 1:
  …"). Every number becomes a full-screen data card.
- **Tutorial / setup (Hinglish).** Split layout: a clean UI mock on top, the
  face below, captions on the seam. An animated cursor clicks; the target
  gets an outline. Setup steps become an animated checklist.
- **Listicle ("5 free tools…").** Promise the count in the first second.
  Progress dots at the top. One card per item: name, one big number, one
  visual. Save the best item for last and tease it out loud.
- **Story / explainer.** Face for the shock line, then graphics. A timeline
  or progress bar stays on screen. One physical analogy shown as simple
  doodles.

## 2. Hook rules (0–3s)

Every strong reference does at least three of these in the first 3 seconds:

- Says the topic and the stake in the first sentence: a big name, a number,
  "free", "your job".
- Shows proof on screen within 1 second (the post, the chart, the clip).
- Changes the visual 2–4 times before 3s (word captions, pill swaps,
  layout change).
- Puts the promise in a box ("in <60s", "9 fastest repos").
- Opens a curiosity gap right after ("but most people can't tell you…").
- Calls out what the viewer already saw ("you've probably seen tons of
  posts…").

## 3. Layouts

Use 2–3 layouts per video and switch between them on the beat. Switching
layout is the main retention engine in the fastest reels.

- **Split / 3-zone:** graphic or UI on the top ~45%, caption in the middle,
  face in a rounded card on the bottom ~40–55%. Captions never cover the
  face.
- **Stacked card:** headline at the top, proof clip in a rounded card,
  face in a rounded-top arch at the bottom.
- **Full face:** chest-up, for emotional lines, honest caveats and the CTA.
- **Full graphic:** data card, checklist, diagram. Face hidden. Keep these
  short and cut back to the face every 2–3 beats. Long faceless stretches
  feel AI-made.

A section title at the top that changes per beat (2–3 words) tells the
viewer where they are.

## 4. Caption systems

Pick ONE system per video and keep its rules strict. Mixing systems with
no rule looks messy.

- **Two-font punch system:** bold serif italic caps for punch words, plain
  bold sans for flow words. 1–3 words per screen.
- **Karaoke line:** a full line shows in grey, and each word turns solid as
  it is spoken. ONE keyword per line sits in an accent-colour box.
- **Label box:** 2–3 words on a solid colour box (title and CTA keyword
  only), with small running subtitles under it so mute viewers can follow.
- **One-word caps:** one ALL-CAPS word per screen. It works over busy
  screen footage.
- **Two-layer (graphics only):** a mixed-font title at the top (small
  italic serif filler + a bold accent key word) and a short subtitle at
  the bottom.

Shared rules:
- 1–4 words on screen, synced to speech.
- Colour flips with the background: white on dark or face, black on light.
- Brand or product names can type on letter by letter as they are spoken.
- Captions stay out of the face zone.
- English by default. Hinglish in Roman script when asked (see `prompt.md`).

## 5. Graphics and B-roll

- Rebuild UI as clean mocks (device frames, browser cards) when explaining
  steps. Use real UI when the proof matters. Mock everything and it starts
  to look templated.
- Fake cursor + coloured outline on the click target.
- An outline box that slides from row to row to point at details.
- Strike-through in red on the thing you are replacing ("$100/month").
- Greyed-out rows for "what you lose".
- Numbers: big numeral, one accent colour, a short label, a count-up or a
  sparkline.
- A small prop that acts out the spoken word (a graduation cap for
  "expert").
- Small coloured tags for key facts (BREAKING, FREE, -13%).
- A persistent small handle header on graphics works as a watermark.

## 6. Motion and transitions

- Hard cuts on the word are the default. Animation happens inside the
  frame, not between shots.
- Inside graphics: build in order (title → number → visual), count-ups,
  bars growing, checklist ticks, lines drawing between nodes.
- Text build-ons: a highlight box wipes in left to right, then its text
  appears.
- Use a flash/glitch or a full-colour background frame only once, as a
  mid-video reset or a real punch moment.
- Face zoom punches are rare in these references. The energy comes from
  layout and graphic changes. Use a punch-in only on a punchline.

## 7. SFX and VFX palette

The audio was not listened to. These are inferred from the visuals and
should be checked by ear when the user reviews.

- Soft click on every cursor click.
- Pop when a card, pill, tag or sticker lands.
- Tick on each checklist step and on count-ups.
- Whoosh on layout swaps and full-screen graphic entrances.
- Typewriter ticks on letter-by-letter text.
- Swish on a strike-through.
- A quiet music bed under the voice. Never louder than speech.
- VFX stays restrained: soft drop shadows, background blur behind a
  floating screenshot, a soft glow on one keyword. No shakes or light
  leaks on every cut.

## 8. Colour and look

- Face footage: natural, soft, slightly warm skin. No heavy grade.
- Graphics: one light or one dark theme per video, black or white type,
  and 1–2 accent colours used everywhere (captions, bars, boxes, divider).
- Use red only for bad news or warnings.
- Match the palette to the topic when it is about one brand (cream +
  orange for Anthropic news). Change the accent pair between videos, so
  BuildArc reels do not all look the same (branding rule in `prompt.md`).

## 9. Pacing

- Fast reels: a new visual every 1.5–2s, a caption change every 1–3 words.
- Give each graphic at least ~2s on screen when the delivery is Hinglish,
  so the text stays readable.
- Breathe on full-face lines, on data reveals and on the CTA.
- Target length for BuildArc: 30–60s. The 95–104s references are too long
  for us. Keep their structure, cut to the 2–3 strongest beats.
- Escalate the examples: practical → clever → wild. Put the best one just
  before the CTA.
- Add one honest caveat near the end. It makes the praise believable.

## 10. CTA

- Comment-keyword CTA ("Comment LIVE"), with the keyword in quotes, in the
  accent colour, in a highlight box.
- Show it as a visual: a mock comment box that types the keyword, or a
  pinned-comment mock.
- Full face for the CTA, optionally pointing at the camera.

## 11. Avoid

- Copying another creator's mascot, logo or signature colour.
- Promising "60 seconds" and running longer.
- Tiny unreadable text in mocks or screenshots. One readable highlight per
  frame.
- Long faceless stretches. Our Hinglish face-to-camera energy is part of
  the appeal.
- Phone-on-monitor shots that are too soft or off-axis to read.
- Gimmicks (glitch, full-colour flash) in every video.
- The same light-cream + orange look on every reel.
