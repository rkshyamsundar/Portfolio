/* ==== COPY - Keep all text here. Never invent facts, links, employers or numbers. ==== */

// Missing values are empty or contain TODO and are hidden from the UI.

export const isMissing = (val?: string | null) =>
  !val || val.trim() === "" || val.toUpperCase().includes("TODO")

// Hero
export const heroTitle = "RK SHYAM"
export const heroSubtitle = "Full-stack · AI · 3D web developer"
export const heroLocation = "Bengaluru, India"
export const heroMenuLinks = [
  { key: "about", label: "About" },
  { key: "journey", label: "Journey" },
  { key: "projects", label: "Projects" },
  { key: "toolbox", label: "Toolbox" },
  { key: "contact", label: "Contact" },
]
export const heroViewBlueprintLabel = "View blueprint"

// IdCard section
export const idCardTitle = "Shyam Sundar Kumar Raju"
export const idCardSubtitle = "B.E. CSE · RNSIT"
export const idCardDates = "2025–2029"
export const idCardRole = "2nd-year B.E. Computer Science & Engineering undergraduate"
export const idCardLocation = "Bengaluru, India"
export const idCardAbout =
  "I'm a second-year Computer Science & Engineering undergraduate at RNS Institute of Technology, Bengaluru. I build full-stack web applications, interactive 3D scroll experiences, cybersecurity awareness tools and modular AI coding agent workflows."
export const idCardGithub = "https://github.com/rkshyamsundar"
export const idCardLeetCode = "https://leetcode.com/u/Shyam_sundar_30/"
export const idCardHuggingFace = "https://huggingface.co/SHYAM3007"

// Journey entries (oldest to newest for the horizontal road)
export const journeyEntries = [
  { key: "joined", date: "2025", title: "Joined RNS Institute of Technology", description: "B.E. CSE (2025–2029)" },
  { key: "innovation", date: "Dec 2025 – Jan 2026", title: "Innovation & Design Thinking field project", description: "Trash to Treasure: Transforming Parks Through Cleanup" },
  { key: "matlab", date: "Jun 2026", title: "Presentations and reports", description: "MATLAB Numerical Methods and AI Prompting Methodologies" },
  { key: "internship", date: "Jul 27 – Aug 14, 2026", title: "Summer internship", description: "TODO" },
  { key: "infosys", date: "Aug 2026", title: "Infosys Springboard technical course", description: "via Skillsoft/Percipio" },
  { key: "nptel", date: "Oct 2026", title: "NPTEL: Problem Solving through Programming in C", description: "12-week course" },
  { key: "rakuten", date: "Nov 2026", title: "Rakuten AI Technology Conference 2026", description: "attended virtually" },
  { key: "gemini", date: "Dec 2026", title: "Google Gemini for Bharat Challenge", description: "participant" },
]

export const educationStats = {
  degree: "B.E. Computer Science & Engineering",
  college: "RNS Institute of Technology",
  year: "2nd year · 3rd semester",
  cgpa: 8.43,
  sgpa1: 8.0,
  sgpa2: 8.85,
  coursework: [
    "Data Structures & Applications",
    "Operating Systems",
    "OOP with Java",
    "Logic Design & Computer Organization",
    "Statistics & Probability Distributions",
  ],
}

// Projects
export const projects = [
  {
    key: "drone-land",
    slug: "drone-land",
    date: "Dec 2026",
    title: "DroneLand",
    description: "Bengaluru-focused 3D aerial land-surveying and orthomosaic web portal.",
    tech: ["React", "TypeScript", "Three.js", "GSAP", "MapLibre GL", "Turf.js"],
    link: null as string | null,
  },
  {
    key: "kavach",
    slug: "kavach",
    date: "Oct–Nov 2026",
    title: "Kavach",
    description:
      "Cybersecurity awareness and scam defence platform with a three-tab scam-reporting section (helplines, step-by-step instructions, incident form with bank/police report downloads), an APK static safety checker and n8n webhook automation.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "n8n"],
    link: null as string | null,
  },
  {
    key: "modular-ai-agent",
    slug: "modular-ai-agent",
    date: "Dec 2026",
    title: "Modular AI Agent Skills",
    description:
      "Published SKILL.md workflow skills including document-prepare-skill, scroll3d-prompt-architect and cinematic prompt skills, for Claude Code, Codex CLI and OpenCode.",
    tech: ["SKILL.md", "Claude Code", "Codex CLI", "OpenCode"],
    link: null as string | null,
  },
  {
    key: "red-team",
    slug: "red-team",
    date: "Nov–Dec 2026",
    title: "Red-Team Localhost & Codebase Auditor CLI",
    description:
      "Inspects local codebases and localhost web UIs for runtime errors, logic loopholes and security vulnerabilities.",
    tech: ["Node.js", "Python"],
    link: null as string | null,
  },
]

// MoreBuilds
export const moreBuilds = [
  {
    key: "stickman",
    date: "Nov 2026",
    title: "Stickman AI Video Pipeline",
    description: "Automated AI stickman animation production.",
    tech: ["Node.js", "FFmpeg 6.1", "NVIDIA APIs"],
  },
  {
    key: "desktop-sprite",
    date: "Aug 2026",
    title: "desktop-sprite-agent v1",
    description: "Desktop companion app published on GitHub.",
    tech: [] as string[],
  },
  {
    key: "e-governance",
    date: "May–Jun 2026",
    title: "Multi-Lingual Smart E-Governance Service Portal",
    description: "Built and presented for the first-year Innovation & Design Project external exam.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Sarvam AI", "Supabase", "MongoDB Atlas"],
  },
  {
    key: "internlink",
    date: "Sep 2025",
    title: "InternLink",
    description: "Concept and pitch for a student internship and interview preparation platform.",
    label: "Concept",
    tech: [] as string[],
  },
]

// Toolbox
export const toolboxGroups = [
  {
    label: "Languages",
    items: ["C", "C++", "Java", "Python", "TypeScript", "JavaScript", "MATLAB"],
  },
  {
    label: "Frontend & 3D",
    items: [
      "React",
      "Vite",
      "Tailwind CSS",
      "shadcn/Radix UI",
      "Three.js",
      "GSAP ScrollTrigger",
      "Lenis",
      "Framer Motion",
      "MapLibre GL",
      "Turf.js",
    ],
  },
  {
    label: "Backend & automation",
    items: ["Node.js", "FastAPI", "Flask", "Tkinter", "Supabase", "MongoDB Atlas", "SQLite", "n8n", "FFmpeg 6.1"],
  },
  {
    label: "AI & tools",
    items: [
      "Ollama",
      "LM Studio",
      "NVIDIA NIM APIs",
      "Google AI Studio",
      "Blender MCP",
      "Google Stitch MCP",
      "VS Code",
      "Cursor",
      "Claude Code",
      "Codex CLI",
      "OpenCode",
      "Git",
      "Figma",
    ],
  },
]

// BeyondCode
export const beyondCodeStamps = [
  { key: "google-cloud", title: "Google Cloud Skills Boost", detail: "Hands-on lab modules (2026)" },
  { key: "cmr-university", title: "CMR University (ACCP)", detail: "Short course in AI and Machine Learning" },
  { key: "ai-for-techies", title: "AIforTechies", detail: "Python Using AI Tools workshop" },
]

// Contact (Email and LinkedIn are TODO per PROJECT_SPEC.md -> hidden automatically)
export const contactEmail = "TODO"
export const contactLinkedIn = "TODO"
export const contactGitHub = "https://github.com/rkshyamsundar"
export const contactLeetCode = "https://leetcode.com/u/Shyam_sundar_30/"
export const contactHuggingFace = "https://huggingface.co/SHYAM3007"

// Blueprint callout positions (percentages of image box)
export const blueprintCallouts = [
  { key: "head", x: 49, y: 11, text: "ideas: AI agents" },
  { key: "shirt-pocket", x: 43, y: 34, text: "React + TypeScript" },
  { key: "belt", x: 50, y: 44, text: "Node.js + FastAPI" },
  { key: "open-hand", x: 76, y: 51, text: "let's build" },
  { key: "shoe", x: 61, y: 93, text: "2025 → 2029" },
]

export const storyboardFrames = [
  { key: "id-card", label: "ID card" },
  { key: "projects", label: "Projects" },
  { key: "toolbox", label: "Toolbox" },
]

export const sceneList = [
  { id: "top", label: "Hero", theme: "paper" as const },
  { id: "about", label: "Who Am I", theme: "blueprint" as const },
  { id: "journey", label: "Journey", theme: "paper" as const },
  { id: "projects", label: "Projects", theme: "blueprint" as const },
  { id: "more-builds", label: "More Builds", theme: "paper" as const },
  { id: "toolbox", label: "Toolbox", theme: "blueprint" as const },
  { id: "beyond-code", label: "Beyond Code", theme: "paper" as const },
  { id: "contact", label: "Contact", theme: "blueprint" as const },
]
