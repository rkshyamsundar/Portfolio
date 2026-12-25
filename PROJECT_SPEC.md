PROJECT SPEC - Portfolio Website for Shyam Sundar Kumar Raju

OWNER: Shyam Sundar Kumar Raju (RK Shyam), Bengaluru
ROLE: 2nd-year B.E. Computer Science & Engineering student; full-stack, AI and 3D web developer
AUDIENCE: recruiters, hackathon organisers and developers, on desktop and phone
STYLE: poster/storyboard editorial site with a "finished build and its blueprint" idea. Still images, giant type, motion. No video, no real-time 3D.

STACK (client-side single-page app only)
- Vite + React + TypeScript + Tailwind CSS v4 + GSAP (ScrollTrigger, @gsap/react useGSAP) + Lenis + Motion (motion/react)
- Do not use Next.js or any server rendering
- Versions: react@19.3.1 react-dom@19.3.1 gsap@3.15.1 @gsap/react@2.1.2 lenis@1.3.30 motion@15.0.2 lucide-react@1.91.0
- Dev: vite@6.4.6 @vitejs/plugin-react@4.7.0 tailwindcss@4.0.17 @tailwindcss/vite@4.0.17 typescript@5.9.3, plus React type packages and sharp (record exact versions in package.json)

DESIGN TOKENS
- Paper #F1F0EC, Ink #171717, Cream #F5E9C8, Gold #B8893B
- Blueprint blue #123A78 (matches the blueprint image), Blueprint line #DCE8FF
- Google Fonts via <link>: Anton (display), Inter (body), JetBrains Mono (labels), Caveat (handwritten callouts)

ASSETS
- Originals: assets/source/hero-main.png and assets/source/hero-blueprint.png. Both are 1664x2496 transparent PNGs, pixel-aligned with each other.
- Script: scripts/images.mjs using sharp to create public/posters/hero-main.webp, hero-blueprint.webp (quality 90, alpha 100, same canvas size) and id-portrait.webp (head-and-shoulders crop of hero-main: left 440, top 90, width 760, height 900).

RULES
- Register GSAP plugins once; every ScrollTrigger inside useGSAP with a scope. React StrictMode on.
- Lenis runs from gsap.ticker with lagSmoothing(0); native touch scrolling (syncTouch: false); clean up on unmount.
- ScrollTrigger.config({ ignoreMobileResize: true }). Use svh/dvh, not 100vh.
- Support prefers-reduced-motion: no pinning, scrubbing or flying parts.
- One animation library per element (do not animate the same node with both GSAP and Motion).
- No horizontal overflow at 390px or 1440px. Keyboard access and visible focus everywhere.
- Preload the hero image; lazy-load everything below it.
- Keep all text as real HTML. Keep all copy in src/content.ts.
- Never invent facts, links, employers or numbers. Where not given, write TODO in content.ts and hide that item from the page.
- Write original components; do not copy third-party component code.

BUILD STEP 1: SETUP
- Create the project, install dependencies, add the tokens and fonts, the folder structure, the image script (run it) and an empty section for each of: Hero, IdCard, Journey, Projects, MoreBuilds, Toolbox, BeyondCode, Contact. Run tsc --noEmit and npm run build.

BUILD STEP 2: HERO AND BLUEPRINT REVEAL
LAYOUT (min-height 100svh)
- Back: paper background (#F1F0EC)
- Giant "RK SHYAM" in Anton, spanning nearly the full width, partly hidden behind the mascot.
- Mascot: hero-main.webp, bottom-centred, height about 92svh (on narrow screens cap width at 100vw), soft CSS floor shadow.
- Top: slim menu (About, Journey, Projects, Toolbox, Contact) and a "View blueprint" button.
- Bottom left: "Full-stack · AI · 3D web developer". Bottom right: "Bengaluru, India". Centre bottom: scroll cue that does not cover the shoes.
- Under 640px: stack RK and SHYAM on two lines behind the mascot; collapse the menu.

BLUEPRINT REVEAL (the key feature)
- Build a HeroScene component with variant "normal" | "blueprint". Render it twice, stacked exactly, so every element sits in the same position in both.
- Blueprint variant: #123A78 background with a fine grid; name as outlined letters with measurement lines; menu, buttons and labels as wireframe boxes with small size notes; mascot is hero-blueprint.webp in the identical box as hero-main.webp.
- Extra items only in the blueprint variant: handwritten Caveat callouts with leader lines, positioned as percentages of the image box:
    head (49%, 11%) "ideas: AI agents"
    shirt pocket (43%, 34%) "React + TypeScript"
    belt (50%, 44%) "Node.js + FastAPI"
    open hand (76%, 51%) "let's build"
    shoe (61%, 93%) "2025 → 2029"
  Plus 3 small storyboard frames at the sides labelled "ID card", "Projects", "Toolbox" (hide them on phones).
- The blueprint layer sits on top, aria-hidden, pointer-events none, and is shown only through a soft-edged circular CSS mask driven by CSS variables --x, --y, --r.
- Desktop: the circle follows the cursor with slight lag (gsap.quickTo), radius about 180px, grows to 260px over the mascot, shrinks to 0 when the pointer leaves. The cursor becomes a crosshair.
- Touch: one automatic sweep after load, then a finger drag moves the circle without blocking vertical scroll.
- "View blueprint" toggles the whole blueprint (aria-pressed). It is the keyboard and reduced-motion route.

SCROLL
- Pin briefly. As I scroll, "RK" slides left, "SHYAM" slides right, the mascot moves left and fades into the next section. Reduced motion: no pin, normal scrolling.

BUILD STEP 3: LOADER AND ID CARD
LOADER (under 2 seconds, once per visit)
- Blueprint background; hero-blueprint.webp is revealed bottom to top like it is being drawn, then wipes to paper. Skip it for reduced motion. Never block longer than 2 seconds.

ID CARD SECTION ("Who am I")
- Left column text: "I'm a second-year Computer Science & Engineering undergraduate at RNS Institute of Technology, Bengaluru. I build full-stack web applications, interactive 3D scroll experiences, cybersecurity awareness tools and modular AI coding agent workflows."
- Right: a lanyard ID card that drops in with a swing when the section enters view. It can be dragged (springs back) and flipped by click, Enter or Space. Use Motion for drag and flip.
- Front: id-portrait.webp, "Shyam Sundar Kumar Raju", "B.E. CSE · RNSIT", "2025–2029".
- Back: role line, GitHub, LeetCode and Hugging Face links, and a QR code for https://github.com/rkshyamsundar.
- After the section scrolls past, a small corner badge appears; clicking it opens the card in a dialog (focus trapped, Escape closes).

BUILD STEP 4: JOURNEY
Timeline entries (chronological):
- Dec 2026: Google Gemini for Bharat Challenge, participant
- Nov 2026: Rakuten AI Technology Conference 2026, attended virtually
- Oct 2026: NPTEL, Problem Solving through Programming in C (12-week course)
- Jul 27 – Aug 14, 2026: Summer internship (organisation and role: TODO)
- Aug 2026: Infosys Springboard technical course via Skillsoft/Percipio
- Jun 2026: Presentations and reports on MATLAB Numerical Methods and AI Prompting Methodologies
- Dec 2025 – Jan 2026: Innovation & Design Thinking field project, "Trash to Treasure: Transforming Parks Through Cleanup"
- 2025: Joined RNS Institute of Technology, B.E. CSE (2025–2029)

Education panel: 2nd year, 3rd semester; CGPA 8.43; 1st sem SGPA 8.0; 2nd sem SGPA 8.85. Coursework: Data Structures & Applications, Operating Systems, OOP with Java, Logic Design & Computer Organization, Statistics & Probability Distributions.

BUILD STEP 5: PROJECTS
PROJECTS: four full-screen cards that stack as I scroll. Each has title, date, description, tech tags, links (TODO = hidden) and a visual. Visual: public/projects/<slug>.webp if the file exists, otherwise a clean drawn wireframe placeholder. On hover or focus, the visual switches to a blueprint wireframe.
1. DroneLand (Dec 2026): Bengaluru-focused 3D aerial land-surveying and orthomosaic web portal. React, TypeScript, Three.js, GSAP, MapLibre GL, Turf.js
2. Kavach (Oct–Nov 2026): cybersecurity awareness and scam defence platform with a three-tab scam-reporting section (helplines, step-by-step instructions, incident form with bank/police report downloads), an APK static safety checker and n8n webhook automation. React, TypeScript, Tailwind CSS, Node.js, n8n
3. Modular AI Agent Skills (Dec 2026): published SKILL.md workflow skills including document-prepare-skill, scroll3d-prompt-architect and cinematic prompt skills, for Claude Code, Codex CLI and OpenCode.
4. Red-Team Localhost & Codebase Auditor CLI (Nov–Dec 2026): inspects local codebases and localhost web UIs for runtime errors, logic loopholes and security vulnerabilities. Node.js, Python

MOREBUILDS: a horizontal strip of storyboard panels moved by scroll (a plain vertical list on phones and for reduced motion).
- Stickman AI Video Pipeline (Nov 2026): automated AI stickman animation production. Node.js, FFmpeg 6.1, NVIDIA APIs
- desktop-sprite-agent v1 (Aug 2026): desktop companion app published on GitHub
- Multi-Lingual Smart E-Governance Service Portal (May–Jun 2026): built and presented for the first-year Innovation & Design Project external exam. React, TypeScript, Vite, Tailwind CSS, Sarvam AI, Supabase, MongoDB Atlas
- InternLink (Sep 2025): concept and pitch for a student internship and interview preparation platform (label it "Concept")

BUILD STEP 6: TOOLBOX, BEYOND CODE, CONTACT AND FINAL CHECK
TOOLBOX: labelled "parts" that fly in and assemble into four groups.
- Languages: C, C++, Java, Python, TypeScript, JavaScript, MATLAB
- Frontend & 3D: React, Vite, Tailwind CSS, shadcn/Radix UI, Three.js, GSAP ScrollTrigger, Lenis, Framer Motion, MapLibre GL, Turf.js
- Backend & automation: Node.js, FastAPI, Flask, Tkinter, Supabase, MongoDB Atlas, SQLite, n8n, FFmpeg 6.1
- AI & tools: Ollama, LM Studio, NVIDIA NIM APIs, Google AI Studio, Blender MCP, Google Stitch MCP, VS Code, Cursor, Claude Code, Codex CLI, OpenCode, Git, Figma

BEYONDCODE
- Certificate stamps: Google Cloud Skills Boost hands-on lab modules (2026); CMR University (ACCP) short course in AI and Machine Learning; AIforTechies "Python Using AI Tools" workshop.
- Interests with original pixel icons that react on hover: watch collecting (minimalist and classic designs), mobile photography (film-simulation presets), anime and manga, custom pixel art. Do not use any copyrighted characters.

CONTACT: "Let's build something." Email: TODO. LinkedIn: TODO. GitHub https://github.com/rkshyamsundar · LeetCode https://leetcode.com/u/Shyam_sundar_30/ · Hugging Face https://huggingface.co/SHYAM3007. The giant name rises in, the mascot returns, and the same blueprint reveal works here (reuse the component).

FINAL CHECK
- Site-wide scroll progress line.
- tsc --noEmit and npm run build pass with no errors.
- Check 1440x900 and 390x844 for horizontal overflow; check reduced motion, keyboard-only use, reload in mid-page and fast scrolling.
- List every remaining TODO and anything you could not test.

WHEN FINISHED
Report what you built, every remaining TODO, anything you could not test, and how to run the site locally.