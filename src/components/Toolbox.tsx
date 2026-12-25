import { useMemo, useState } from "react"
import { motion } from "motion/react"
import { toolboxGroups } from "../content"
import { PoseImage } from "./PoseImage"
import { sound } from "../lib/sound"

interface StickerItem {
  id: string
  label: string
  group: string
  initX: number
  initY: number
  initRot: number
  accent: string
}

const ACCENTS = [
  "bg-[var(--cream)] text-[var(--ink)] border-[var(--ink)]/20",
  "bg-[var(--paper)] text-[var(--ink)] border-[var(--ink)]/20",
  "bg-[var(--gold)] text-[var(--ink)] border-[var(--ink)]/30",
  "bg-[var(--blueprint-line)] text-[var(--blueprint)] border-[var(--blueprint)]/25",
]

export function Toolbox() {
  const [sorted, setSorted] = useState(false)
  const [dropSeed, setDropSeed] = useState(0)

  const stickers = useMemo<StickerItem[]>(() => {
    const items: StickerItem[] = []
    let idx = 0
    toolboxGroups.forEach((group, gIdx) => {
      group.items.forEach((label) => {
        const pseudo = Math.sin((idx + 1 + dropSeed) * 12.9898) * 43758.5453
        const frac = pseudo - Math.floor(pseudo)
        items.push({
          id: `${group.label}-${label}`,
          label,
          group: group.label,
          initX: (frac - 0.5) * 40,
          initY: -((idx % 5) * 28 + 30),
          initRot: (frac - 0.5) * 18,
          accent: ACCENTS[gIdx % ACCENTS.length],
        })
        idx += 1
      })
    })
    return items
  }, [dropSeed])

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--blueprint-line)]/70 mb-2">
            05 / Parts Bin
          </p>
          <h2 className="font-display text-5xl sm:text-7xl uppercase tracking-tight leading-[0.9] text-[var(--blueprint-line)]">
            Toolbox
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              sound.stamp()
              setSorted((prev) => !prev)
            }}
            aria-pressed={sorted}
            className="press-feedback font-mono-label text-xs uppercase tracking-wider px-5 py-2.5 rounded-full bg-[var(--gold)] text-[var(--ink)] font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blueprint-line)]"
          >
            {sorted ? "Scatter pile" : "Sort into groups"}
          </button>
          {!sorted && (
            <button
              type="button"
              onClick={() => {
                sound.paper()
                setDropSeed((s) => s + 1)
              }}
              className="press-feedback font-mono-label text-xs uppercase tracking-wider px-4 py-2.5 rounded-full border border-[var(--blueprint-line)]/35 text-[var(--blueprint-line)] hover:border-[var(--blueprint-line)] cursor-pointer"
            >
              Re-drop
            </button>
          )}
        </div>
      </div>

      {!sorted ? (
        <div className="relative rounded-3xl border border-dashed border-[var(--blueprint-line)]/35 bg-[var(--blueprint)]/50 p-6 sm:p-10 min-h-[380px] flex flex-col lg:flex-row items-end gap-8 overflow-hidden">
          {/* Interactive tossed/piled sticker bed */}
          <div className="flex-1 flex flex-wrap gap-2.5 content-end pb-2">
            {stickers.map((s, i) => (
              <motion.span
                key={`${s.id}-${dropSeed}`}
                drag
                dragElastic={0.4}
                dragConstraints={{ left: -120, right: 120, top: -180, bottom: 30 }}
                initial={{ y: s.initY, opacity: 0, rotate: s.initRot * 1.4 }}
                whileInView={{ y: 0, opacity: 1, rotate: s.initRot }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 16,
                  delay: Math.min(i * 0.018, 0.55),
                }}
                whileDrag={{ scale: 1.12, zIndex: 30 }}
                onDragStart={() => sound.click()}
                data-cursor="DRAG"
                className={`select-none cursor-grab active:cursor-grabbing font-mono-label text-xs px-3 py-1.5 rounded-md border shadow-md ${s.accent}`}
              >
                {s.label}
              </motion.span>
            ))}
          </div>

          {/* pose-laptop seated on top of the pile (head-size calibrated scale 0.725) */}
          <div className="hidden lg:flex w-[320px] shrink-0 justify-center items-end self-end -mb-10 pointer-events-none">
            <div className="h-[340px] flex items-end">
              <PoseImage
                pose="pose-laptop"
                alt="Mascot seated with laptop"
                className="h-full w-auto"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {toolboxGroups.map((group) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="rounded-2xl border border-[var(--blueprint-line)]/30 bg-[var(--blueprint)]/60 p-6"
            >
              <h3 className="font-display text-2xl uppercase tracking-wide text-[var(--gold)] mb-4">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono-label text-xs px-3 py-1.5 rounded-md border border-[var(--blueprint-line)]/25 bg-[var(--blueprint)] text-[var(--blueprint-line)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
