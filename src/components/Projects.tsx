import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { X } from "lucide-react"
import { projects } from "../content"
import { PoseImage } from "./PoseImage"
import { sound } from "../lib/sound"

interface ProjectsProps {
  openSlug?: string | null
  onClearOpenSlug?: () => void
}

function ProjectPreview({ slug, title }: { slug: string; title: string }) {
  const [imgOk, setImgOk] = useState(true)

  return (
    <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-dashed border-[var(--blueprint-line)]/50 bg-[var(--blueprint)]/60 flex items-center justify-center p-4">
      {imgOk && (
        <img
          src={`./projects/${slug}.webp`}
          alt={title}
          loading="lazy"
          onError={() => setImgOk(false)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {!imgOk && (
        <div className="relative w-full h-full border border-[var(--blueprint-line)]/30 rounded-lg flex flex-col justify-between p-4">
          <div className="flex items-center justify-between font-mono-label text-[10px] uppercase tracking-wider text-[var(--blueprint-line)]/60">
            <span>Wireframe // {slug}</span>
            <span>16:10</span>
          </div>
          <div className="text-center">
            <span className="font-callout text-3xl sm:text-4xl text-[var(--blueprint-line)]/90">
              {title}
            </span>
          </div>
          <div className="flex gap-2">
            <span className="h-1.5 flex-1 bg-[var(--blueprint-line)]/20 rounded-full" />
            <span className="h-1.5 w-16 bg-[var(--gold)]/70 rounded-full" />
          </div>
        </div>
      )}
    </div>
  )
}

function TiltCard({
  children,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode
  onClick: () => void
  ariaLabel: string
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      data-cursor="OPEN"
      onPointerMove={(e) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = (e.clientX - rect.left) / rect.width - 0.5
        const ny = (e.clientY - rect.top) / rect.height - 0.5
        setTilt({ rx: -ny * 7, ry: nx * 9 })
      }}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className="w-full text-left rounded-2xl border border-[var(--blueprint-line)]/30 bg-[var(--blueprint)]/55 hover:border-[var(--gold)] p-6 sm:p-8 shadow-xl cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)]"
    >
      {children}
    </motion.button>
  )
}

export function Projects({ openSlug, onClearOpenSlug }: ProjectsProps) {
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const selected = projects.find((p) => p.key === selectedKey) ?? null

  useEffect(() => {
    if (openSlug) {
      const match = projects.find((p) => p.slug === openSlug)
      if (match) setSelectedKey(match.key)
      onClearOpenSlug?.()
    }
  }, [openSlug, onClearOpenSlug])

  useEffect(() => {
    if (!selectedKey) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedKey(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [selectedKey])

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
        <div>
          <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--blueprint-line)]/70 mb-2">
            03 / Selected Builds
          </p>
          <h2 className="font-display text-5xl sm:text-7xl uppercase tracking-tight leading-[0.9] text-[var(--blueprint-line)]">
            Projects
          </h2>
        </div>
        <p className="font-mono-label text-xs text-[var(--blueprint-line)]/70 max-w-xs">
          Click any project plate to inspect its full blueprint detail.
        </p>
      </div>

      {/* Full-width asymmetric project scenes with pose-point on the left pointing right */}
      <div className="space-y-16 lg:space-y-24">
        {projects.map((project, idx) => (
          <div
            key={project.key}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left column: pose-point gestures right toward the project card */}
            <div className="hidden lg:flex lg:col-span-3 justify-center items-end h-[360px]">
              {idx === 0 ? (
                <div className="h-[360px] flex items-end">
                  <PoseImage
                    pose="pose-point"
                    alt="Mascot pointing toward project"
                    className="h-full w-auto"
                  />
                </div>
              ) : (
                <div className="text-left w-full border-l border-dashed border-[var(--blueprint-line)]/30 pl-5 py-6">
                  <span className="font-display text-7xl text-[var(--blueprint-line)]/20 leading-none block">
                    0{idx + 1}
                  </span>
                  <span className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--blueprint-line)]/65 mt-2 block">
                    {project.date}
                  </span>
                </div>
              )}
            </div>

            {/* Right column: project plate */}
            <div className="lg:col-span-9">
              <TiltCard
                ariaLabel={`Open details for ${project.title}`}
                onClick={() => {
                  sound.click()
                  setSelectedKey(project.key)
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-6">
                    <ProjectPreview slug={project.slug} title={project.title} />
                  </div>
                  <div className="md:col-span-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3 font-mono-label text-[11px] uppercase tracking-wider text-[var(--gold)]">
                        <span>Plate 0{idx + 1}</span>
                        <span>{project.date}</span>
                      </div>
                      <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[var(--blueprint-line)] leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--blueprint-line)]/80 mt-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono-label text-[11px] px-2.5 py-1 rounded border border-[var(--blueprint-line)]/25 bg-[var(--blueprint)]/70 text-[var(--blueprint-line)]/90"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        ))}
      </div>

      {/* Expandable detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={() => setSelectedKey(null)}
            className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl blueprint-grid border border-[var(--blueprint-line)]/40 text-[var(--blueprint-line)] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[var(--gold)]">
                    {selected.date}
                  </span>
                  <h3 className="font-display text-4xl uppercase tracking-wide mt-1">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedKey(null)}
                  aria-label="Close project detail"
                  className="p-2 rounded-full border border-[var(--blueprint-line)]/30 hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ProjectPreview slug={selected.slug} title={selected.title} />

              <p className="mt-5 text-base leading-relaxed text-[var(--blueprint-line)]/90">
                {selected.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono-label text-xs px-3 py-1 rounded border border-[var(--blueprint-line)]/30 bg-[var(--blueprint)]/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
