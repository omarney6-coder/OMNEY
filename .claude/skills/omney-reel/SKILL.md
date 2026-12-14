---
name: omney-reel
description: Edit a client's talking video into a short vertical reel in the OMNEY house style (speaker cut out, cards behind the head, a caption on every word, sound effects and camera shakes), with the Cardboard video tools. Use whenever the user sends or names a video of someone speaking and asks for a reel, montage or edit "like this", or asks for a reel for a client.
---

# OMNEY reel

The user (voice only, speaks Darija) sells websites and promo videos to Moroccan brands. They showed a
reference reel on 2026-12-14 and asked that every talking-video edit look like it, done for them
end to end. This skill is that style, built with the Cardboard connector (`mcp__Cardboard__*`).

## The look (from the reference reel)

1. **Cut out the speaker** from their background (`matte_media`).
2. **Cards behind the head**: rounded panels with a short word, an icon-free label or a product
   photo, sliding in behind the cut-out on key words, in the client's brand colours.
3. **A caption on every word**, timed to the voice (`transcribe_media`, then word-synced captions).
   Darija in Arabic script, right to left; Latin brand names as they are written. Check with `look`
   that Arabic letters join and run right to left; if they don't, tell the user and use bold
   centred lines in place of word-by-word.
4. **Sound effects** on card entries and cuts (whoosh, pop, click) and **small camera shakes or
   punch-ins** on the strongest words. Read Cardboard's `sound-design` skill (`read_skill`).
5. **9:16, 10 to 15 seconds**, the hook in the first second, the client's WhatsApp or page at the end.

## Steps

1. Read Cardboard's guide once per session: `docs` topic `cardboard`, then `synced-captions` and
   `motion-graphics`.
2. Start from the closest recipe rather than from nothing: `cutout-podcast-clip-guide` (speaker
   cut-outs and cards) or `talking-head-meta-ad` (presenter ad with a benefit card). Open it with
   `start_recipe`, read `recipe/RECIPE.md` with `read_recipe`, and restyle it to the look above.
3. Footage: the user cannot use their hands beyond a tap. Files attached in the chat do not reach
   Cardboard. Prefer `download_media` from a link; otherwise open `upload_media` and say in one line
   that one tap on the card is needed.
4. Build the edit with `apply_timeline`, check it with `verify_timeline` and `look`, then show it with
   `show_preview`. Export with `export_video` only when the user says it is good.
5. Never invent testimonials, prices or claims for a client; use only what the client said in the video.
6. Reply in Darija, short: what the reel shows, what to change if they want.

## Without Cardboard (local path)

When the footage can't reach Cardboard, or Cardboard's captions can't write Arabic well, build the
reel here instead: cards, word captions and shakes as a Remotion composition (`remotion-best-practices`,
`remotion-captions`, `remotion-render`) or an HTML animatic rendered frame by frame (`video-animatic`),
then finish loudness and export with `video-conform`. Cutting the speaker out needs a
background-removal model locally; if none can be installed, keep the speaker in a rounded card instead.

## Not yet proven

This style has not been run end to end yet. On the first real job, say so, and note here what
worked (recipe used, caption method for Arabic, sound choices) so the next reel is faster.

## OMNEY end sting on every video (user's rule, 2026-12-14)

Every video or edit made for the user ends with the OMNEY logo reveal (logo "4D": horseshoe-arch O,
metallic gold on #111, OMNEY in Cormorant Garamond). Files are in
`.claude/skills/omney-motion/assets/omney-end-sting/`: `omney-logo-reveal.mp4` (4 s, 1080x1920, with
its sound), `logo_reveal.html` (seekable source, `window.__seek(t)`), `logo.svg` + `logo_seek.js` to
build it into a page, `sting.wav`. Append it after the last shot, or build it into the end card.

