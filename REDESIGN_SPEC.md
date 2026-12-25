# Redesign my portfolio: cinematic and fully interactive

Read PROJECT_SPEC.md and the current code first. This is a redesign of the existing site, not a new project. Save this prompt as REDESIGN_SPEC.md. Where it conflicts with PROJECT_SPEC.md, this one wins.

## Skills to load
Load and apply these if installed: UI UX Pro Max, Taste Skill, GSAP skills, Scroll World, Apple Design, and Emil Kowalski's design engineering skill. Tell me which ones you could not find. Use them for design and motion judgement only. The stack stays the same: no Next.js, no video, no real-time 3D.

## Keep
- The hero composition and the cursor blueprint reveal work well. Do not break them.
- Palette, fonts, copy in src/content.ts, and the rule never to invent facts or links.

## Problems to fix
- Everything below the hero is a narrow centred column on the same off-white, with almost no motion.
- A faint grey box shows under the shoes, and the scroll cue line crosses a shoe.
- "organisation and role not yet specified" is visible on the page. Hide any missing value.
- The ID card lanyard is a short black stub, and the bottom of the card is empty.

## Art direction
- One continuous story: scenes alternate between PAPER (#F1F0EC) and BLUEPRINT (#123A78 with grid). Scene changes are wipes, masks or page folds, never a hard edge.
- Use the full width, asymmetric poster layouts and huge type. Every scene needs one clear focal moment.
- Grain on paper, grid and measurement marks on blueprint.

## Travelling mascot
- Optional poses may exist as assets/source/pose-card.png, pose-walk.png, pose-point.png, pose-laptop.png, pose-wave.png. Extend the image script to convert whichever exist to transparent WebP.
- On desktop, a mascot layer accompanies the scroll and changes pose per scene with a masked wipe. If a pose is missing, use hero-main.webp. Never show a broken image. It must never cover text or controls.

## Scenes and scroll choreography
1. HERO: letters rise in one by one on load. The mascot and name move at different depths with the pointer. On scroll, the camera pushes in and the blueprint circle expands to fill the screen, which becomes the next scene.
2. WHO AM I (blueprint): pinned. The paragraph lights up word by word. A full-length woven lanyard drops from the top of the screen with the ID card, with pendulum physics, drag, throw and flip. Fill the card with a barcode, "Bengaluru" and a signature line. Use pose-card.
3. JOURNEY (paper): pinned horizontal road, oldest to newest. A path draws as I scroll, pose-walk walks along it, and each milestone pops up as a signpost. CGPA and SGPA count up; coursework arrives as stickers I can drag.
4. PROJECTS (blueprint): each project is a full-screen scene. A wireframe draws itself, then fills into the real screenshot if public/projects/<slug>.webp exists. Cards tilt with the pointer. Clicking expands a card into a detail view with a shared-element transition. pose-point gestures at the project.
5. MORE BUILDS (paper): a draggable, throwable horizontal storyboard with film-strip frames that skew with scroll speed.
6. TOOLBOX (blueprint): skills are stickers that fall and pile up with simple 2D physics. I can grab and toss them. A "sort" button snaps them into the four groups. pose-laptop sits on the pile.
7. BEYOND CODE (paper): certificates slam down as rubber stamps. Each hobby has a small interaction: a watch with hands showing my local time, a camera that switches colour filters, flickable comic panels, and a tiny pixel painting grid.
8. CONTACT (paper, ending in blueprint): giant "LET'S BUILD" stretches with scroll, pose-wave appears, and the cursor reveal returns. Buttons are magnetic.

## Site-wide interactions
- Custom cursor that changes label over draggable, clickable and reveal areas (fine pointers only).
- Magnetic buttons, tilt cards, and a preview that follows the cursor on project links.
- A side rail showing the current scene; click to jump.
- Command menu on Ctrl/Cmd+K with a terminal mode: help, about, projects, open <name>, blueprint, sound on, sound off, clear. Also give it a visible button.
- Sound: off by default with a clear toggle. Synthesise soft clicks, paper and stamp sounds with Web Audio; no audio files; no sound before the first user action.
- A few hidden details, listed for me in your final report.

## Motion quality
- Use GSAP (ScrollTrigger, SplitText, Flip, Draggable, InertiaPlugin, DrawSVG, MotionPath) for scroll and drag; Motion for UI transitions. Never both on one element.
- UI transitions 150–300ms with strong ease-out; springs only for things I drag or throw. Animations must be interruptible.
- Animate transform, opacity, clip-path and masks. Target 60fps; pause physics and loops when off screen.
- Pinned scenes must be short enough that I never scroll twice without something changing.

## Mobile and accessibility
- Under 768px: no horizontal pinning; scenes stack vertically with lighter reveals, touch dragging must not block scrolling, and physics is reduced.
- prefers-reduced-motion: no pinning, scrubbing or physics; all content visible.
- Keyboard access for everything, including buttons as an alternative to dragging. Visible focus. Readable contrast on both backgrounds.

## How to work
1. Write a short REDESIGN_PLAN.md, then continue without waiting.
2. Build in this order: transitions and site-wide layer, then scenes 1–8.
3. After each scene run npx tsc --noEmit and npm run build and fix every error.
4. Never run dev, serve or preview servers; I will test in the browser.
5. At the end, report what works, what you could not test, any missing skills, hidden details and remaining TODOs. Do not claim anything you did not verify.

All five pose images are now in assets/source/. Convert them to WebP and use them in their scenes.
- Scale every pose by head size so the mascot doesn't grow or shrink between scenes. The seated laptop image is framed closer, so its head is much larger in the file.
- Line up standing and walking poses at the feet, and seat the laptop pose on the sticker pile.
- pose-walk faces right, so the journey road must move in that direction. pose-point points right, so keep the project content on that side.
- pose-card holds a blank white card at the upper left. In the Who Am I scene, place it beside the ID card without covering it.
Do not run dev servers. Finish with tsc --noEmit and npm run build.
