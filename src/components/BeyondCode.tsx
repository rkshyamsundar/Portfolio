import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { beyondCodeStamps } from "../content"
import { sound } from "../lib/sound"

const FILTERS = [
  { name: "Natural", css: "none", tint: "bg-transparent" },
  { name: "Portra Warm", css: "sepia(0.28) saturate(1.25) contrast(1.05)", tint: "bg-amber-400/15" },
  { name: "Tri-X Mono", css: "grayscale(1) contrast(1.28)", tint: "bg-zinc-900/10" },
  { name: "Cine Cyan", css: "hue-rotate(-14deg) saturate(1.15) contrast(1.1)", tint: "bg-sky-500/15" },
]

const COMIC_PANELS = [
  { id: 1, caption: "01. Late-night sketch", bg: "bg-[var(--cream)]", accent: "bg-[var(--ink)]" },
  { id: 2, caption: "02. Build & break", bg: "bg-[var(--blueprint)] text-[var(--blueprint-line)]", accent: "bg-[var(--gold)]" },
  { id: 3, caption: "03. Ship the frame", bg: "bg-[var(--paper)]", accent: "bg-[var(--blueprint)]" },
]

const PIXEL_COLORS = ["transparent", "#171717", "#B8893B", "#123A78"]

export function BeyondCode() {
  const [now, setNow] = useState(() => new Date())
  const [filterIdx, setFilterIdx] = useState(0)
  const [panelIdx, setPanelIdx] = useState(0)
  const [pixels, setPixels] = useState<number[]>(() => {
    const arr = Array(64).fill(0)
    // Friendly original mini heart/sparkle default pattern
    ;[18, 21, 26, 29, 41, 46, 50, 51, 52, 53].forEach((i) => {
      arr[i] = 2
    })
    ;[10, 13, 34, 37].forEach((i) => {
      arr[i] = 1
    })
    return arr
  })

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const secDeg = now.getSeconds() * 6
  const minDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1
  const hrDeg = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5
  const activeFilter = FILTERS[filterIdx]
  const activePanel = COMIC_PANELS[panelIdx]

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14">
      <div className="mb-12">
        <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--gold)] mb-2">
          06 / Offline
        </p>
        <h2 className="font-display text-5xl sm:text-7xl uppercase tracking-tight leading-[0.9] text-[var(--ink)]">
          Beyond Code
        </h2>
      </div>

      {/* Rubber-stamp certificates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {beyondCodeStamps.map((stamp, idx) => (
          <motion.div
            key={stamp.key}
            initial={{ opacity: 0, scale: 1.5, rotate: idx % 2 === 0 ? -9 : 7 }}
            whileInView={{ opacity: 1, scale: 1, rotate: idx % 2 === 0 ? -2.5 : 2 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 280, damping: 18, delay: idx * 0.12 }}
            onClick={() => sound.stamp()}
            className="rounded-xl border-2 border-dashed border-[var(--blueprint)]/55 bg-[var(--cream)]/60 p-6 cursor-pointer hover:border-[var(--gold)] transition-colors"
          >
            <span className="inline-block font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--blueprint)] border border-[var(--blueprint)]/40 px-2 py-0.5 rounded mb-3">
              Verified Stamp
            </span>
            <h3 className="font-display text-2xl uppercase tracking-wide text-[var(--ink)] leading-snug">
              {stamp.title}
            </h3>
            <p className="text-sm text-[var(--ink)]/70 mt-2">{stamp.detail}</p>
          </motion.div>
        ))}
      </div>

      {/* 4 Interactive hobby toys */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* 1. Watch collecting — live local time analog watch */}
        <div className="rounded-2xl border border-[var(--ink)]/15 bg-[var(--cream)]/45 p-5 flex flex-col justify-between">
          <div className="flex flex-col items-center py-3">
            <div className="relative w-32 h-32 rounded-full border-4 border-[var(--ink)] bg-[var(--paper)] shadow-inner flex items-center justify-center">
              {[0, 90, 180, 270].map((deg) => (
                <span
                  key={deg}
                  className="absolute w-1 h-2.5 bg-[var(--ink)]"
                  style={{ transform: `rotate(${deg}deg) translateY(-50px)` }}
                />
              ))}
              {/* Hour hand */}
              <span
                className="absolute w-1.5 h-8 bg-[var(--ink)] rounded-full origin-bottom bottom-1/2"
                style={{ transform: `rotate(${hrDeg}deg)` }}
              />
              {/* Minute hand */}
              <span
                className="absolute w-1 h-11 bg-[var(--ink)] rounded-full origin-bottom bottom-1/2"
                style={{ transform: `rotate(${minDeg}deg)` }}
              />
              {/* Second hand */}
              <span
                className="absolute w-0.5 h-12 bg-[var(--gold)] rounded-full origin-bottom bottom-1/2"
                style={{ transform: `rotate(${secDeg}deg)` }}
              />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--ink)] z-10" />
            </div>
            <span className="font-mono-label text-[11px] text-[var(--ink)]/70 mt-3 tabular-nums">
              {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-base text-[var(--ink)]">Watch collecting</h3>
            <p className="text-xs text-[var(--ink)]/65 mt-1">Minimalist & classic designs.</p>
          </div>
        </div>

        {/* 2. Mobile photography — filter-switching viewfinder */}
        <div className="rounded-2xl border border-[var(--ink)]/15 bg-[var(--cream)]/45 p-5 flex flex-col justify-between">
          <div>
            <div className="relative h-32 rounded-xl overflow-hidden border border-[var(--ink)]/20 bg-gradient-to-br from-amber-200 via-sky-300 to-indigo-500">
              <div
                className={`absolute inset-0 transition-all duration-200 ${activeFilter.tint}`}
                style={{ filter: activeFilter.css }}
              >
                <div className="absolute bottom-0 inset-x-0 h-10 bg-zinc-900/45" />
                <div className="absolute top-4 right-5 w-8 h-8 rounded-full bg-amber-100/90 shadow-lg" />
              </div>
              <span className="absolute top-2 left-2 font-mono-label text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-black/55 text-white">
                {activeFilter.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                sound.click()
                setFilterIdx((i) => (i + 1) % FILTERS.length)
              }}
              className="mt-3 w-full press-feedback font-mono-label text-[11px] uppercase tracking-wider py-2 rounded-lg border border-[var(--ink)]/25 bg-[var(--paper)] hover:border-[var(--ink)] cursor-pointer"
            >
              Switch film preset →
            </button>
          </div>
          <div className="mt-3">
            <h3 className="font-semibold text-base text-[var(--ink)]">Mobile photography</h3>
            <p className="text-xs text-[var(--ink)]/65 mt-1">Film-simulation presets.</p>
          </div>
        </div>

        {/* 3. Anime & manga — flickable original comic panels */}
        <div className="rounded-2xl border border-[var(--ink)]/15 bg-[var(--cream)]/45 p-5 flex flex-col justify-between">
          <div>
            <button
              type="button"
              onClick={() => {
                sound.paper()
                setPanelIdx((i) => (i + 1) % COMIC_PANELS.length)
              }}
              className={`w-full h-32 rounded-xl border-2 border-[var(--ink)] p-4 flex flex-col justify-between text-left transition-transform active:scale-95 cursor-pointer ${activePanel.bg}`}
            >
              <div className="flex justify-between items-center">
                <span className={`w-8 h-2 rounded-full ${activePanel.accent}`} />
                <span className="font-mono-label text-[10px] opacity-65">
                  {panelIdx + 1}/{COMIC_PANELS.length}
                </span>
              </div>
              <span className="font-callout text-2xl leading-none">{activePanel.caption}</span>
            </button>
            <p className="mt-2 font-mono-label text-[10px] text-[var(--ink)]/55 text-center">
              Click panel to flick next
            </p>
          </div>
          <div className="mt-2">
            <h3 className="font-semibold text-base text-[var(--ink)]">Anime & manga</h3>
            <p className="text-xs text-[var(--ink)]/65 mt-1">Storytelling & visual rhythm.</p>
          </div>
        </div>

        {/* 4. Custom pixel art — interactive 8×8 grid */}
        <div className="rounded-2xl border border-[var(--ink)]/15 bg-[var(--cream)]/45 p-5 flex flex-col justify-between">
          <div>
            <div className="grid grid-cols-8 gap-1 bg-[var(--paper)] p-2 rounded-xl border border-[var(--ink)]/20 w-fit mx-auto">
              {pixels.map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Pixel ${idx + 1}`}
                  onClick={() => {
                    sound.click()
                    setPixels((prev) => {
                      const next = [...prev]
                      next[idx] = (next[idx] + 1) % PIXEL_COLORS.length
                      return next
                    })
                  }}
                  className="w-3.5 h-3.5 rounded-[2px] border border-[var(--ink)]/12 cursor-pointer"
                  style={{ backgroundColor: PIXEL_COLORS[c] }}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                sound.paper()
                setPixels(Array(64).fill(0))
              }}
              className="mt-2 w-full font-mono-label text-[10px] uppercase tracking-wider text-[var(--ink)]/60 hover:text-[var(--ink)] cursor-pointer"
            >
              Clear canvas
            </button>
          </div>
          <div className="mt-2">
            <h3 className="font-semibold text-base text-[var(--ink)]">Custom pixel art</h3>
            <p className="text-xs text-[var(--ink)]/65 mt-1">Tap cells to paint original sprites.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
