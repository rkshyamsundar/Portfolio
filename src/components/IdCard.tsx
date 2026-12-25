import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { motion } from "motion/react"
import {
  idCardAbout,
  idCardDates,
  idCardGithub,
  idCardHuggingFace,
  idCardLeetCode,
  idCardLocation,
  idCardRole,
  idCardSubtitle,
  idCardTitle,
} from "../content"
import { PoseImage } from "./PoseImage"
import { sound } from "../lib/sound"

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2]

export function IdCard() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [flipped, setFlipped] = useState(false)
  const words = idCardAbout.split(" ")

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced || !sectionRef.current) return

      const mm = gsap.matchMedia()
      mm.add("(min-width: 768px)", () => {
        // Word-by-word highlight synced with scroll
        gsap.fromTo(
          ".whoami-word",
          { opacity: 0.24 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        )

        // Lanyard drops in with a gentle pendulum swing
        gsap.from(".lanyard-rig", {
          yPercent: -45,
          rotation: -9,
          transformOrigin: "top center",
          duration: 1.1,
          ease: "elastic.out(1, 0.55)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  const handleToggleFlip = () => {
    sound.paper()
    setFlipped((prev) => !prev)
  }

  return (
    <div ref={sectionRef} className="relative max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Left: Editorial headline + word-by-word lit bio */}
        <div className="lg:col-span-5 relative z-10">
          <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--blueprint-line)]/70 mb-4">
            01 / Dossier · RNSIT
          </p>
          <h2 className="font-display text-5xl sm:text-7xl uppercase tracking-tight text-[var(--blueprint-line)] leading-[0.9] mb-8">
            Who am I
          </h2>

          <p className="text-lg sm:text-2xl leading-[1.5] font-medium text-[var(--blueprint-line)]">
            {words.map((word, idx) => (
              <span key={idx} className="whoami-word inline-block mr-[0.28em]">
                {word}
              </span>
            ))}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggleFlip}
              className="press-feedback font-mono-label text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-[var(--blueprint-line)]/40 text-[var(--blueprint-line)] hover:bg-[var(--blueprint-line)] hover:text-[var(--blueprint)] cursor-pointer"
            >
              {flipped ? "Show front" : "Flip ID card"}
            </button>
            <span className="font-mono-label text-[11px] text-[var(--blueprint-line)]/60">
              Drag, throw or press Enter to flip
            </span>
          </div>
        </div>

        {/* Center: pose-card beside the ID card (upper-left held card stays uncovered) */}
        <div className="hidden lg:flex lg:col-span-3 justify-center items-end self-end h-[520px] pointer-events-none">
          <div className="h-[460px] w-full flex items-end justify-center">
            <PoseImage pose="pose-card" alt="Mascot holding blank ID card" className="h-full w-auto" />
          </div>
        </div>

        {/* Right: Full-length woven lanyard hanging from top + draggable/flippable ID card */}
        <div className="lg:col-span-4 flex justify-center relative -mt-8 lg:-mt-28">
          <div className="lanyard-rig flex flex-col items-center">
            {/* Full-length woven lanyard strap */}
            <div
              aria-hidden="true"
              className="w-7 h-32 sm:h-40 lanyard-weave border-x border-[var(--gold)]/30 shadow-md"
            />
            {/* Metallic swivel clasp */}
            <div aria-hidden="true" className="flex flex-col items-center -mt-1 z-10">
              <div className="w-9 h-3 rounded-sm bg-gradient-to-b from-zinc-200 to-zinc-500 border border-zinc-600 shadow" />
              <div className="w-4 h-4 rounded-full border-[3px] border-zinc-300 -mt-1 bg-transparent" />
              <div className="w-8 h-2.5 rounded-t-sm bg-zinc-400 -mt-1 border border-zinc-600" />
            </div>

            {/* Draggable, throwable & flippable ID card */}
            <div className="w-[290px] sm:w-[310px] -mt-1" style={{ perspective: "1100px" }}>
              <motion.div
                drag
                dragConstraints={{ left: -40, right: 40, top: -20, bottom: 30 }}
                dragElastic={0.35}
                dragTransition={{ bounceStiffness: 220, bounceDamping: 18 }}
                whileDrag={{ scale: 1.03, rotate: 4 }}
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
                onClick={handleToggleFlip}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    handleToggleFlip()
                  }
                }}
                role="button"
                tabIndex={0}
                data-cursor="FLIP"
                aria-label={flipped ? "Show front of ID card" : "Flip ID card to view credentials"}
                className="relative w-full aspect-[3/4.65] cursor-grab active:cursor-grabbing rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front face */}
                <div className="backface-hidden absolute inset-0 rounded-2xl bg-[var(--paper)] text-[var(--ink)] border border-[var(--ink)]/20 shadow-2xl overflow-hidden flex flex-col">
                  <div className="bg-[var(--ink)] text-[var(--paper)] px-5 py-3 flex items-center justify-between">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.22em]">
                      Student ID · RNSIT
                    </span>
                    <span className="font-mono-label text-[10px] text-[var(--gold)]">
                      {idCardDates}
                    </span>
                  </div>

                  {/* Slot cutout visual */}
                  <div className="flex justify-center pt-2">
                    <span className="w-12 h-2 rounded-full bg-[var(--ink)]/15 border border-[var(--ink)]/20" />
                  </div>

                  <div className="px-5 pt-2.5 flex-1 flex flex-col justify-between pb-4">
                    <div>
                      <div className="w-full h-[205px] rounded-lg overflow-hidden bg-[var(--cream)] border border-[var(--ink)]/15">
                        <img
                          src="./posters/id-portrait.webp"
                          alt={idCardTitle}
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>

                      <h3 className="font-display text-2xl uppercase tracking-wide leading-tight mt-3">
                        {idCardTitle}
                      </h3>
                      <p className="font-mono-label text-[11px] text-[var(--ink)]/70 mt-0.5">
                        {idCardSubtitle}
                      </p>
                    </div>

                    {/* Filled bottom area: city, signature & barcode */}
                    <div className="pt-3 mt-3 border-t border-dashed border-[var(--ink)]/20 space-y-2">
                      <div className="flex items-end justify-between">
                        <div>
                          <span className="block font-mono-label text-[9px] uppercase tracking-wider text-[var(--ink)]/45">
                            Base
                          </span>
                          <span className="font-mono-label text-xs font-medium text-[var(--ink)]">
                            {idCardLocation.replace(", India", "")}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="font-callout text-2xl leading-none text-[var(--blueprint)]">
                            RK Shyam
                          </span>
                          <span className="block border-t border-[var(--ink)]/40 text-[8px] font-mono-label uppercase tracking-wider text-[var(--ink)]/45">
                            Signature
                          </span>
                        </div>
                      </div>

                      {/* Barcode */}
                      <div className="flex items-stretch justify-between h-7 pt-1" aria-hidden="true">
                        {BARCODE_WIDTHS.map((w, i) => (
                          <span
                            key={i}
                            className="bg-[var(--ink)] block"
                            style={{ width: `${w * 2}px`, opacity: i % 3 === 0 ? 0.95 : 0.78 }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back face */}
                <div
                  className="backface-hidden absolute inset-0 rounded-2xl bg-[var(--ink)] text-[var(--cream)] border border-[var(--gold)]/45 shadow-2xl p-6 flex flex-col justify-between"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--gold)] mb-3">
                      Verified Profile
                    </p>
                    <p className="text-base leading-snug font-medium text-[var(--paper)]">
                      {idCardRole}
                    </p>
                    <p className="font-mono-label text-xs text-[var(--cream)]/60 mt-1">
                      {idCardLocation}
                    </p>

                    <ul className="mt-6 space-y-3 font-mono-label text-xs">
                      <li>
                        <a
                          href={idCardGithub}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="underline underline-offset-4 hover:text-[var(--gold)]"
                        >
                          GitHub ↗
                        </a>
                      </li>
                      <li>
                        <a
                          href={idCardLeetCode}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="underline underline-offset-4 hover:text-[var(--gold)]"
                        >
                          LeetCode ↗
                        </a>
                      </li>
                      <li>
                        <a
                          href={idCardHuggingFace}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="underline underline-offset-4 hover:text-[var(--gold)]"
                        >
                          Hugging Face ↗
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--cream)]/20">
                    <div>
                      <span className="block font-mono-label text-[9px] uppercase tracking-wider text-[var(--cream)]/50">
                        Scan profile
                      </span>
                      <span className="font-mono-label text-[10px] text-[var(--cream)]/85">
                        github.com/rkshyamsundar
                      </span>
                    </div>
                    <div className="bg-white p-1.5 rounded shrink-0">
                      <img
                        src="https://api.qrserver.com/v1/create-qr-code/?data=https%3A%2F%2Fgithub.com%2Frkshyamsundar&size=120x120&format=png"
                        alt="QR code for GitHub profile"
                        loading="lazy"
                        className="w-16 h-16 block"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
