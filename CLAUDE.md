# OMNEY

Branded online-store websites for Moroccan brands. Reply to the user in Moroccan Darija (Arabic script).

## Websites: always use the scrolltide-ai-studio skill

For every website, landing page or demo built in this repo, use the `scrolltide-ai-studio` skill
(`.claude/skills/scrolltide-ai-studio/`). The user asked for this on 2026-12-10.
Alongside it, use `design-taste-frontend` (`.claude/skills/design-taste-frontend/`, added 2026-12-14)
for design quality: its rules and its finish gate, so a site does not look generic or AI-made.

- Unless the user asks otherwise, deliver one self-contained `index.html` per site (the skill's
  no-build-step path), like the existing demos: fast on phones and weak connections, Arabic/Darija RTL.
- Keep the shop basics on every site: cash on delivery, WhatsApp, a simple order form.

The skill's nine library builds (`library/*.md` except `INDEX.md`) are not committed, because
their licence forbids redistribution and this repository is public. Before using the skill,
restore them if they are missing:

```bash
git clone --depth 1 https://github.com/scrolltide/ai-studio-skill /tmp/ai-studio-skill && cp /tmp/ai-studio-skill/skills/scrolltide-ai-studio/library/*.md .claude/skills/scrolltide-ai-studio/library/
```

## Videos: use the omney-reel skill

For a client's talking video turned into a reel, use `omney-reel` (`.claude/skills/omney-reel/`).
For animated pieces without a speaker (product reveals, kinetic type, logo reveals), use `omney-motion`.
Helpers: Cardboard's own skills (`sound-design`, `transitions`, `color-grade`, via `list_skills`),
`video-director`, `video-animatic`, `video-conform`, `short-form-video`, and the Remotion skills.

The Remotion skills (`remotion-*`) declare no licence for redistribution, so they are not committed.
Restore them before a video job if they are missing:

```bash
git clone --depth 1 https://github.com/remotion-dev/skills /tmp/remotion-skills && cp -r /tmp/remotion-skills/skills/remotion-* .claude/skills/
```
