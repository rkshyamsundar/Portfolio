# REDESIGN_PLAN.md

## Architecture & Visual Rhythm
Full-width poster/storyboard portfolio alternating between **PAPER** (`#F1F0EC` + subtle SVG grain) and **BLUEPRINT** (`#123A78` + grid + measurement marks). Scene boundaries use angled/curved SVG masks and clip-path wipes rather than hard horizontal cuts.

## Pose Calibration (head-size normalized)
Measured from `assets/source/*.png` (all `1664×2496`):
- `hero-main.webp` (head ~399px, feet `97.0%`) → scale `1.00`
- `pose-card.webp` (head ~390px, feet `94.7%`) → scale `1.00` (placed left/beside ID card so held blank card stays clear)
- `pose-walk.webp` (head ~394px, feet `94.0%`, faces right) → scale `1.01` (walks left→right along Journey road)
- `pose-point.webp` (head ~385px, feet `95.4%`, points right) → scale `1.03` (left side of Projects, content on right)
- `pose-laptop.webp` (head ~550px, bottom `89.6%`, seated closer) → scale `0.725` (seated atop Toolbox sticker pile)
- `pose-wave.webp` (head ~395px, feet `95.0%`) → scale `1.00` (Contact finale)

## Build Order
1. **Assets & Tokens**: Extend `src/scripts/images.mjs` to convert all 5 pose PNGs to transparent WebP (`public/posters/`), run it, and update `src/index.css` & `src/content.ts` (hide missing internship description).
2. **Site-Wide Layer**: `src/lib/sound.ts` (Web Audio synth, muted by default), `src/components/CustomCursor.tsx`, `src/components/MagneticButton.tsx`, `src/components/SideRail.tsx`, `src/components/CommandMenu.tsx` (Ctrl/Cmd+K + terminal commands).
3. **Scenes 1–2**: `HeroScene.tsx` (letter rise, parallax depth, expanding blueprint iris on scroll, fixed shoe shadow & scroll cue) + `IdCard.tsx` (pinned Blueprint Who Am I, word-by-word highlight, full-length woven lanyard with pendulum/drag/throw/flip, barcode, signature, `pose-card`).
4. **Scenes 3–4**: `Journey.tsx` (Paper pinned horizontal road moving right with `pose-walk`, drawing SVG path, signposts, counting CGPA/SGPA, draggable coursework stickers) + `Projects.tsx` (Blueprint full-screen project scenes, self-drawing wireframe, pointer tilt, `pose-point`, expandable shared-element detail modal).
5. **Scenes 5–6**: `MoreBuilds.tsx` (Paper draggable film-strip storyboard skewing with velocity) + `Toolbox.tsx` (Blueprint 2D falling/pile sticker physics with grab/toss, `sort` button into 4 groups, `pose-laptop` seated on pile).
6. **Scenes 7–8**: `BeyondCode.tsx` (Paper rubber-stamp certificates, live local-time watch, filter-switching camera, flickable comic panels, pixel painting grid) + `Contact.tsx` (Paper→Blueprint ending, stretching `LET'S BUILD`, `pose-wave`, cursor reveal, magnetic buttons).
7. **Final Check**: `npx tsc --noEmit` and `npm run build` after each milestone (no dev servers).
