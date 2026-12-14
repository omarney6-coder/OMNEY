---
name: omney-motion
description: Make motion graphics for a Moroccan client brand in the OMNEY house style - product reveals, Darija kinetic type, menu or price cards, logo reveals and cash-on-delivery end cards - rendered to MP4 for Instagram and WhatsApp. Use whenever the user asks for motion graphics, an animated ad, an animated title, a logo animation or an "animated video" without footage of someone speaking (for talking videos use omney-reel).
---

# OMNEY motion graphics

The user (voice only, speaks Darija) sells websites and promo videos to Moroccan brands: restaurants,
perfume, watches, clothes, beauty. This skill makes their animated pieces, end to end, with no hand work
from them. Talking-head reels are `omney-reel`; this is everything animated without a speaker.

## What to make

- **Product reveal** (5 to 10 s): the product photo arrives, turns or is cut out, its name and one benefit
  land in Darija, then the price and the order button.
- **Kinetic Darija type** (10 to 15 s): the client's message word by word, big, in sync with a voice-over
  or music.
- **Menu or price card** (restaurants): each dish slides in with its price; one dish can split open to show
  what is inside (an idea the user liked from a "muffin cross-section" menu).
- **Logo reveal** (3 to 5 s): for the start or end of any video.
- **End card** on every piece: cash on delivery, delivery time, the client's WhatsApp number or page.

## How to build it

1. Fix length, size and words first with `video-director` and `video-beat-board`
   (9:16 for Reels and Status, 1:1 for feed, 16:9 for a site's hero).
2. Build it here, from the client's own photos, logo and words, with one of:
   - **Remotion** (preferred for anything with many moving parts): `remotion-best-practices`,
     then `remotion-create`, `remotion-markup`, `remotion-captions`, `remotion-render`.
     If the `remotion-*` skills are missing, restore them (CLAUDE.md has the command).
   - **HTML animatic** for simpler pieces: `video-animatic` renders it frame by frame with Playwright.
   - **Cardboard** `<code>` graphics when the piece goes into a Cardboard project.
3. Voice-over: ElevenLabs in Darija (the user's earlier promo used the voice "Houssam"; check it still
   exists with `creative_list_voices`). Music and sound effects: Cardboard `search_music`, `search_sfx`.
4. Finish with `video-conform` (loudness, captions, a checked MP4), then look at frames before sending.

## OMNEY end sting on every video (user's rule, 2026-12-14)

Every video or edit made for the user ends with the OMNEY logo reveal (logo "4D": horseshoe-arch O,
metallic gold on #111, OMNEY in Cormorant Garamond). Files are in
`.claude/skills/omney-motion/assets/omney-end-sting/`: `omney-logo-reveal.mp4` (4 s, 1080x1920, with
its sound), `logo_reveal.html` (seekable source, `window.__seek(t)`), `logo.svg` + `logo_seek.js` to
build it into a page, `sting.wav`. Append it after the last shot, or build it into the end card.

## House rules

- **Client's look**: their colours and logo; fonts Amiri or Tajawal for Arabic, Cormorant Garamond for
  Latin, unless the brand has its own. Simple rounded buttons.
- **No drawn or illustrated-looking elements**: the user rejected them. Real photos, clean shapes, type.
- **One continuous piece, not slides**: something carries across each change of scene; overlap scenes;
  no fade to an empty frame. One ground, one set of colours for the whole piece.
- **No filler decoration**: no uppercase labels above headings, no lines under titles, no grid or dot
  backgrounds, no orange or purple unless it is the brand's colour.
- **Arabic right to left**: check in rendered frames that letters join and lines run right to left.
- **Never invent** prices, reviews, numbers or claims; use only what the client gave. Missing facts
  become a visible placeholder the user fills.
- Reply in Darija, short: what the piece shows and what can change.

## What worked (first job, 2026-12-14: OMNEY's own 16 s ad)

- Voice first: ElevenLabs `eleven_v3`, voice "Houssam" (id from `creative_list_voices`), one take. The
  run status returns word start times: time every word and scene change to them.
- Then one HTML page with `window.__seek(t)` (pure function of time, no CSS animations), Tajawal +
  Cormorant Garamond from Google Fonts, rendered frame by frame at 1080x1920, 30 fps with Node
  Playwright screenshots piped to ffmpeg; voice added with `loudnorm=I=-14`. About 30 s to render.
- Check frames at every scene change before sending: off-screen elements peeked in at the frame edge
  the first time, and a phone screenshot shorter than the screen left a white gap.
- Leave out screenshots that show another company's brand (the perfume demo shows a Dior bottle).
