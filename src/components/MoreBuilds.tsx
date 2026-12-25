import { useRef, useState } from "react"
import { motion } from "motion/react"
import { moreBuilds } from "../content"
import { sound } from "../lib/sound"

export function MoreBuilds() {
  const railRef = useRef<HTMLDivElement>(null)
  const [skew, setSkew] = useState(0)

  return (
    <div className="w-full overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--gold)] mb-2">
            04 / Film Strip
          </p>
          <h2 className="font-display text-5xl sm:text-7xl uppercase tracking-tight leading-[0.9] text-[var(--ink)]">
            More Builds
          </h2>
        </div>
        <p className="font-mono-label text-xs text-[var(--ink)]/60">
          Drag & toss the storyboard strip →
        </p>
      </div>

      {/* Film-strip horizontal draggable band */}
      <div
        ref={railRef}
        className="relative bg-[var(--ink)] py-5 border-y-4 border-[var(--ink)] overflow-hidden"
      >
        {/* Top sprocket holes */}
        <div
          aria-hidden="true"
          className="flex justify-around gap-6 px-4 mb-4 opacity-90"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={`top-${i}`}
              className="w-6 h-3.5 rounded-[3px] bg-[var(--paper)] shrink-0"
            />
          ))}
        </div>

        <motion.div
          drag="x"
          dragConstraints={{ left: -720, right: 0 }}
          dragElastic={0.2}
          dragTransition={{ power: 0.3, timeConstant: 240 }}
          onDrag={(_, info) => {
            const next = Math.max(-7, Math.min(7, info.velocity.x * 0.008))
            setSkew(next)
          }}
          onDragEnd={() => {
            sound.paper()
            setSkew(0)
          }}
          data-cursor="DRAG"
          className="flex gap-6 px-6 sm:px-14 w-max cursor-grab active:cursor-grabbing"
        >
          {moreBuilds.map((build, idx) => (
            <motion.article
              key={build.key}
              animate={{ skewX: skew }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="w-[300px] sm:w-[360px] shrink-0 rounded-xl bg-[var(--paper)] text-[var(--ink)] border border-[var(--cream)]/20 p-6 flex flex-col justify-between min-h-[240px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--gold)]">
                    Frame 0{idx + 1} · {build.date}
                  </span>
                  {build.label && (
                    <span className="font-mono-label text-[10px] uppercase tracking-wider bg-[var(--gold)] text-[var(--paper)] rounded px-2 py-0.5">
                      {build.label}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide leading-tight">
                  {build.title}
                </h3>
                <p className="text-sm text-[var(--ink)]/75 mt-2.5 leading-relaxed">
                  {build.description}
                </p>
              </div>

              {build.tech && build.tech.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {build.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-label text-[10px] bg-[var(--cream)] border border-[var(--ink)]/10 rounded px-2 py-0.5 text-[var(--ink)]/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom sprocket holes */}
        <div
          aria-hidden="true"
          className="flex justify-around gap-6 px-4 mt-4 opacity-90"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={`bot-${i}`}
              className="w-6 h-3.5 rounded-[3px] bg-[var(--paper)] shrink-0"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
