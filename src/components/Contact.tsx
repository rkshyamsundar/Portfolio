import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import {
  contactEmail,
  contactGitHub,
  contactHuggingFace,
  contactLeetCode,
  contactLinkedIn,
  isMissing,
} from "../content"
import { MagneticButton } from "./MagneticButton"
import { PoseImage } from "./PoseImage"

export function Contact() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)

  const links = [
    { label: "Email", value: contactEmail, href: `mailto:${contactEmail}` },
    { label: "LinkedIn", value: contactLinkedIn, href: contactLinkedIn },
    { label: "GitHub", value: contactGitHub, href: contactGitHub },
    { label: "LeetCode", value: contactLeetCode, href: contactLeetCode },
    { label: "Hugging Face", value: contactHuggingFace, href: contactHuggingFace },
  ].filter((item) => !isMissing(item.value))

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced || !wrapRef.current) return

      gsap.fromTo(
        ".contact-stretch-title",
        { scaleX: 0.9, letterSpacing: "-0.02em" },
        {
          scaleX: 1.04,
          letterSpacing: "0.02em",
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 85%",
            end: "bottom bottom",
            scrub: true,
          },
        }
      )
    },
    { scope: wrapRef }
  )

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = revealRef.current
    if (!el) return
    const rect = e.currentTarget.getBoundingClientRect()
    el.style.setProperty("--x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--y", `${e.clientY - rect.top}px`)
    el.style.setProperty("--r", "160px")
  }

  const handlePointerLeave = () => {
    revealRef.current?.style.setProperty("--r", "0px")
  }

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-cursor="REVEAL"
      className="relative w-full overflow-hidden blueprint-grid text-[var(--blueprint-line)] py-20 sm:py-28"
    >
      {/* Subtle paper spotlight reveal on hover */}
      <div
        ref={revealRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-surface hero-mask opacity-25"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--gold)] mb-4">
              07 / Finale · Bengaluru
            </p>
            <h2 className="contact-stretch-title font-display text-[17vw] sm:text-[12vw] lg:text-[9.5vw] uppercase leading-[0.86] origin-left text-[var(--blueprint-line)]">
              Let&apos;s build
            </h2>
            <p className="text-base sm:text-lg text-[var(--blueprint-line)]/75 mt-5 max-w-lg">
              Open to hackathons, ambitious web builds, AI workflows, and engineering collaborations.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {links.map((item) => (
                <MagneticButton
                  key={item.label}
                  href={item.href}
                  external={item.href.startsWith("http")}
                  cursorLabel="OPEN"
                  className="font-mono-label text-xs uppercase tracking-wider px-6 py-3 rounded-full bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--gold)] hover:text-[var(--ink)] font-medium shadow-lg"
                >
                  {item.label} ↗
                </MagneticButton>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="h-[340px] sm:h-[400px] flex items-end pointer-events-none">
              <PoseImage
                pose="pose-wave"
                alt="Mascot waving goodbye"
                className="h-full w-auto"
              />
            </div>
          </div>
        </div>

        <footer className="mt-16 pt-6 border-t border-[var(--blueprint-line)]/20 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-label text-[11px] text-[var(--blueprint-line)]/60">
          <span>Shyam Sundar Kumar Raju · RK Shyam</span>
          <span>2025–2029 · RNS Institute of Technology, Bengaluru</span>
        </footer>
      </div>
    </div>
  )
}
