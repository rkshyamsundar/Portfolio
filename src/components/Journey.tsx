import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { motion } from "motion/react"
import { educationStats, isMissing, journeyEntries } from "../content"
import { PoseImage } from "./PoseImage"
import { sound } from "../lib/sound"

export function Journey() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const walkerRef = useRef<HTMLDivElement>(null)
  const [counts, setCounts] = useState({ cgpa: 0, s1: 0, s2: 0 })

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced || !wrapRef.current) {
        setCounts({
          cgpa: educationStats.cgpa,
          s1: educationStats.sgpa1,
          s2: educationStats.sgpa2,
        })
        return
      }

      // Count up CGPA & SGPA once visible
      const counterObj = { cgpa: 0, s1: 0, s2: 0 }
      gsap.to(counterObj, {
        cgpa: educationStats.cgpa,
        s1: educationStats.sgpa1,
        s2: educationStats.sgpa2,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".journey-stats",
          start: "top 85%",
          once: true,
        },
        onUpdate: () => {
          setCounts({
            cgpa: Number(counterObj.cgpa.toFixed(2)),
            s1: Number(counterObj.s1.toFixed(1)),
            s2: Number(counterObj.s2.toFixed(2)),
          })
        },
      })

      const mm = gsap.matchMedia()
      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current
        const path = pathRef.current
        const walker = walkerRef.current
        if (!track) return

        const scrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120)

        if (path) {
          const len = path.getTotalLength()
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top top",
            end: () => `+=${Math.max(900, scrollDist() * 0.9)}`,
            scrub: 0.7,
            pin: true,
            invalidateOnRefresh: true,
          },
        })

        tl.to(track, { x: () => -scrollDist(), ease: "none" }, 0)

        if (path) {
          tl.to(path, { strokeDashoffset: 0, ease: "none" }, 0)
        }

        if (walker) {
          tl.to(walker, { x: () => scrollDist() * 0.92, ease: "none" }, 0)
        }
      })

      return () => mm.revert()
    },
    { scope: wrapRef }
  )

  return (
    <div ref={wrapRef} className="relative w-full overflow-hidden">
      {/* Header strip */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 pt-6 sm:pt-10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--gold)] mb-2">
            02 / Road · 2025 → 2026
          </p>
          <h2 className="font-display text-5xl sm:text-7xl uppercase tracking-tight leading-[0.9] text-[var(--ink)]">
            Journey
          </h2>
        </div>

        {/* Education counters */}
        <div className="journey-stats flex flex-wrap items-end gap-6 sm:gap-10 bg-[var(--cream)] border border-[var(--ink)]/12 rounded-2xl px-6 py-4">
          <div>
            <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[var(--ink)]/55">
              CGPA
            </span>
            <span className="font-display text-3xl sm:text-4xl text-[var(--ink)] tabular-nums">
              {counts.cgpa.toFixed(2)}
            </span>
          </div>
          <div>
            <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[var(--ink)]/55">
              Sem 1
            </span>
            <span className="font-display text-3xl sm:text-4xl text-[var(--ink)] tabular-nums">
              {counts.s1.toFixed(1)}
            </span>
          </div>
          <div>
            <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[var(--ink)]/55">
              Sem 2
            </span>
            <span className="font-display text-3xl sm:text-4xl text-[var(--ink)] tabular-nums">
              {counts.s2.toFixed(2)}
            </span>
          </div>
          <div className="hidden sm:block text-right">
            <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[var(--gold)]">
              {educationStats.year}
            </span>
            <span className="text-xs font-medium text-[var(--ink)]/75">
              {educationStats.college}
            </span>
          </div>
        </div>
      </div>

      {/* Desktop pinned horizontal road moving left -> right */}
      <div className="hidden md:block relative pt-6 pb-8">
        <div
          ref={trackRef}
          className="relative flex items-end gap-8 pl-14 pr-32 min-h-[380px] w-max"
        >
          {/* SVG road path drawn as you scroll */}
          <svg
            aria-hidden="true"
            viewBox="0 0 2600 90"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 bottom-10 w-full h-24 overflow-visible"
          >
            <path
              d="M 20 55 Q 320 20, 620 52 T 1280 48 T 1940 52 T 2580 42"
              fill="none"
              stroke="rgba(23,23,23,0.14)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              ref={pathRef}
              d="M 20 55 Q 320 20, 620 52 T 1280 48 T 1940 52 T 2580 42"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* pose-walk walks right along the road */}
          <div
            ref={walkerRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-8 bottom-8 z-20 h-[235px]"
          >
            <PoseImage pose="pose-walk" className="h-full w-auto" />
          </div>

          {journeyEntries.map((entry, idx) => (
            <article
              key={entry.key}
              className="relative z-10 w-[270px] shrink-0 rounded-2xl bg-[var(--paper)] border border-[var(--ink)]/18 shadow-sm p-5 mb-24 hover:border-[var(--gold)] transition-colors"
              style={{ transform: `translateY(${idx % 2 === 0 ? "-38px" : "0px"})` }}
            >
              <span className="inline-block font-mono-label text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--gold)]/15 text-[var(--gold)] mb-2">
                {entry.date}
              </span>
              <h3 className="font-display text-xl uppercase tracking-wide text-[var(--ink)] leading-snug">
                {entry.title}
              </h3>
              {!isMissing(entry.description) && (
                <p className="text-xs text-[var(--ink)]/70 mt-1.5 leading-relaxed">
                  {entry.description}
                </p>
              )}
              <span
                aria-hidden="true"
                className="block w-px h-10 bg-[var(--ink)]/30 absolute left-8 -bottom-10"
              />
            </article>
          ))}
        </div>
      </div>

      {/* Mobile vertical stacked timeline */}
      <div className="md:hidden px-4 space-y-4 pb-8">
        {journeyEntries.map((entry) => (
          <article
            key={entry.key}
            className="rounded-xl bg-[var(--cream)]/55 border border-[var(--ink)]/12 p-4"
          >
            <span className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--gold)]">
              {entry.date}
            </span>
            <h3 className="font-semibold text-base text-[var(--ink)] mt-1">{entry.title}</h3>
            {!isMissing(entry.description) && (
              <p className="text-xs text-[var(--ink)]/70 mt-1">{entry.description}</p>
            )}
          </article>
        ))}
      </div>

      {/* Draggable coursework stickers */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 pb-14">
        <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--ink)]/50 mb-3">
          Coursework stickers · drag me
        </p>
        <div className="flex flex-wrap gap-2.5">
          {educationStats.coursework.map((course, i) => (
            <motion.span
              key={course}
              drag
              dragConstraints={{ left: -40, right: 40, top: -25, bottom: 25 }}
              dragElastic={0.35}
              whileDrag={{ scale: 1.08, rotate: i % 2 === 0 ? 4 : -4 }}
              onDragStart={() => sound.paper()}
              data-cursor="DRAG"
              className="inline-block select-none cursor-grab active:cursor-grabbing font-mono-label text-xs px-3.5 py-2 rounded-lg border border-[var(--ink)]/20 bg-[var(--cream)] shadow-sm text-[var(--ink)]"
              style={{ rotate: `${i % 2 === 0 ? -1.5 : 1.5}deg` }}
            >
              {course}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  )
}
