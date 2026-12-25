import { useEffect, useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import {
  blueprintCallouts,
  heroLocation,
  heroMenuLinks,
  heroSubtitle,
  heroViewBlueprintLabel,
  storyboardFrames,
} from "../content"
import { sound } from "../lib/sound"

export interface HeroSceneProps {
  variant: "normal" | "blueprint"
  showBlueprint: boolean
  onToggleBlueprint: () => void
  onPointerEnterMascot?: () => void
  onPointerLeaveMascot?: () => void
  onOpenCommand?: () => void
}

function SplitWord({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden ${className}`}>
      {text.split("").map((char, idx) => (
        <span
          key={`${text}-${idx}`}
          className="hero-letter inline-block will-change-transform"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  )
}

export function HeroScene({
  variant,
  showBlueprint,
  onToggleBlueprint,
  onPointerEnterMascot,
  onPointerLeaveMascot,
  onOpenCommand,
}: HeroSceneProps) {
  const isBlueprint = variant === "blueprint"

  return (
    <div
      className={`relative w-full h-[100svh] overflow-hidden select-none ${
        isBlueprint
          ? "blueprint-grid text-[var(--blueprint-line)]"
          : "paper-surface text-[var(--ink)]"
      }`}
    >
      {/* Giant RK SHYAM wordmark behind the mascot (parallax layer 1) */}
      <div className="hero-depth-name pointer-events-none absolute inset-x-0 top-[14svh] sm:top-[15svh] flex flex-col sm:flex-row items-center justify-center leading-[0.84] tracking-[-0.02em] z-10 px-2">
        <span
          className={`hero-word-left font-display uppercase text-[28vw] sm:text-[18vw] lg:text-[17vw] ${
            isBlueprint ? "blueprint-outline-text" : "text-[var(--ink)]"
          }`}
        >
          <SplitWord text="RK" />
        </span>
        <span className="hidden sm:inline-block w-[4vw]" aria-hidden="true" />
        <span
          className={`hero-word-right font-display uppercase text-[28vw] sm:text-[18vw] lg:text-[17vw] ${
            isBlueprint ? "blueprint-outline-text" : "text-[var(--ink)]"
          }`}
        >
          <SplitWord text="SHYAM" />
        </span>
      </div>

      {/* Measurement line in blueprint variant */}
      {isBlueprint && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 sm:inset-x-12 top-[12.5svh] flex items-center gap-2 text-[10px] font-mono-label text-[var(--blueprint-line)]/75 z-10"
        >
          <span className="h-3 border-l border-[var(--blueprint-line)]/70" />
          <span className="flex-1 border-t border-dashed border-[var(--blueprint-line)]/60" />
          <span>100vw · display / anton</span>
          <span className="flex-1 border-t border-dashed border-[var(--blueprint-line)]/60" />
          <span className="h-3 border-r border-[var(--blueprint-line)]/70" />
        </div>
      )}

      {/* Storyboard frames at the sides (blueprint only, desktop/tablet) */}
      {isBlueprint && (
        <div aria-hidden="true" className="hidden md:block pointer-events-none">
          {storyboardFrames.map((frame, i) => {
            const positions = [
              "left-8 top-[39svh]",
              "right-8 top-[33svh]",
              "right-12 top-[59svh]",
            ]
            return (
              <div
                key={frame.key}
                className={`absolute ${positions[i]} z-10 w-28 border border-dashed border-[var(--blueprint-line)]/60 p-2 bg-[var(--blueprint)]/55`}
              >
                <div className="h-14 border border-[var(--blueprint-line)]/40 mb-1.5" />
                <span className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--blueprint-line)]/80">
                  {frame.label}
                </span>
              </div>
            )
          })}
        </div>
      )}

      {/* Mascot image container (parallax layer 2) - identical box in both variants */}
      <div className="hero-depth-mascot absolute inset-x-0 bottom-[6svh] sm:bottom-[4svh] flex justify-center z-20 pointer-events-none">
        <div
          className="relative h-[76svh] sm:h-[85svh] max-w-[100vw] aspect-[1664/2496]"
          onPointerEnter={isBlueprint ? undefined : onPointerEnterMascot}
          onPointerLeave={isBlueprint ? undefined : onPointerLeaveMascot}
          style={{ pointerEvents: isBlueprint ? "none" : "auto" }}
        >
          {/* Soft feathered elliptical contact shadow - no rectangular box edge */}
          {!isBlueprint && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-[56%] h-8"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(23,23,23,0.18) 0%, rgba(23,23,23,0.06) 45%, rgba(23,23,23,0) 75%)",
              }}
            />
          )}

          <img
            src={isBlueprint ? "./posters/hero-blueprint.webp" : "./posters/hero-main.webp"}
            alt={isBlueprint ? "" : "RK Shyam illustrated mascot"}
            className="w-full h-full object-contain object-bottom block"
            draggable={false}
          />

          {/* Blueprint handwritten callouts anchored as percentages of mascot box */}
          {isBlueprint &&
            blueprintCallouts.map((c) => (
              <div
                key={c.key}
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
                className="pointer-events-none absolute -translate-y-1/2 flex items-center gap-1.5 z-30"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--blueprint-line)] shadow-[0_0_0_3px_rgba(220,232,255,0.25)] shrink-0" />
                <span className="w-6 sm:w-10 border-t border-[var(--blueprint-line)]/80 shrink-0" />
                <span className="font-callout text-base sm:text-xl leading-none text-[var(--blueprint-line)] whitespace-nowrap drop-shadow">
                  {c.text}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Top navigation bar */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5">
        <a
          href="#top"
          className={`font-mono-label text-xs sm:text-sm font-medium tracking-[0.18em] uppercase px-2.5 py-1 ${
            isBlueprint
              ? "border border-dashed border-[var(--blueprint-line)]/60 text-[var(--blueprint-line)]"
              : "text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
          }`}
        >
          RK.SYS
          {isBlueprint && <span className="ml-2 text-[9px] opacity-70">48×24</span>}
        </a>

        <nav aria-label="Primary" className="hidden sm:flex items-center gap-5 lg:gap-7">
          {heroMenuLinks.map((item) => (
            <a
              key={item.key}
              href={`#${item.key}`}
              onClick={() => !isBlueprint && sound.click()}
              className={`font-mono-label text-xs uppercase tracking-wider transition-colors ${
                isBlueprint
                  ? "border border-dashed border-[var(--blueprint-line)]/50 px-2 py-1 text-[var(--blueprint-line)]/90"
                  : "text-[var(--ink)]/80 hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {!isBlueprint && onOpenCommand && (
            <button
              type="button"
              onClick={() => {
                sound.click()
                onOpenCommand()
              }}
              className="hidden md:inline-flex font-mono-label text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full border border-[var(--ink)]/20 bg-[var(--paper)]/80 text-[var(--ink)]/80 hover:border-[var(--ink)] press-feedback cursor-pointer"
            >
              ⌘K
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (isBlueprint) return
              sound.click()
              onToggleBlueprint()
            }}
            aria-pressed={isBlueprint ? undefined : showBlueprint}
            tabIndex={isBlueprint ? -1 : 0}
            data-cursor="REVEAL"
            className={`press-feedback font-mono-label text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full cursor-pointer ${
              isBlueprint
                ? "border border-[var(--blueprint-line)] text-[var(--blueprint-line)]"
                : showBlueprint
                ? "bg-[var(--blueprint)] text-[var(--blueprint-line)] border border-[var(--blueprint)]"
                : "border border-[var(--ink)]/25 bg-[var(--paper)]/80 text-[var(--ink)] hover:border-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
            }`}
          >
            {showBlueprint && !isBlueprint ? "Close blueprint" : heroViewBlueprintLabel}
          </button>
        </div>
      </header>

      {/* Bottom metadata row (cleanly below the shoes so nothing overlaps them) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center justify-between px-4 sm:px-8 pb-3 sm:pb-4 gap-3">
        <p
          className={`font-mono-label text-[10px] sm:text-xs leading-snug ${
            isBlueprint
              ? "border border-dashed border-[var(--blueprint-line)]/50 px-2 py-0.5 text-[var(--blueprint-line)]/90"
              : "text-[var(--ink)]/80"
          }`}
        >
          {heroSubtitle}
        </p>

        <div
          className={`hidden md:flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.2em] ${
            isBlueprint ? "text-[var(--blueprint-line)]/75" : "text-[var(--ink)]/60"
          }`}
        >
          <span>Scroll ↓</span>
        </div>

        <p
          className={`font-mono-label text-[10px] sm:text-xs text-right leading-snug ${
            isBlueprint
              ? "border border-dashed border-[var(--blueprint-line)]/50 px-2 py-0.5 text-[var(--blueprint-line)]/90"
              : "text-[var(--ink)]/80"
          }`}
        >
          {heroLocation}
        </p>
      </div>
    </div>
  )
}

interface HeroProps {
  showBlueprint: boolean
  onToggleBlueprint: () => void
  onOpenCommand: () => void
}

export function Hero({ showBlueprint, onToggleBlueprint, onOpenCommand }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null)
  const blueprintLayerRef = useRef<HTMLDivElement>(null)
  const overMascotRef = useRef(false)
  const xToRef = useRef<gsap.QuickToFunc | null>(null)
  const yToRef = useRef<gsap.QuickToFunc | null>(null)
  const rToRef = useRef<gsap.QuickToFunc | null>(null)
  const stateRef = useRef({ x: 0, y: 0, r: 0 })

  useEffect(() => {
    const layer = blueprintLayerRef.current
    if (!layer) return
    stateRef.current = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.45, r: 0 }

    const apply = () => {
      layer.style.setProperty("--x", `${stateRef.current.x}px`)
      layer.style.setProperty("--y", `${stateRef.current.y}px`)
      layer.style.setProperty("--r", `${stateRef.current.r}px`)
    }
    apply()

    xToRef.current = gsap.quickTo(stateRef.current, "x", { duration: 0.24, ease: "power2.out", onUpdate: apply })
    yToRef.current = gsap.quickTo(stateRef.current, "y", { duration: 0.24, ease: "power2.out", onUpdate: apply })
    rToRef.current = gsap.quickTo(stateRef.current, "r", { duration: 0.28, ease: "power2.out", onUpdate: apply })

    // Touch auto sweep once after load
    const isTouch = window.matchMedia("(hover: none)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (isTouch && !reduced) {
      const tl = gsap.timeline({ delay: 1.8 })
      tl.to(stateRef.current, { r: 145, duration: 0.4, onUpdate: apply })
        .to(stateRef.current, { x: window.innerWidth * 0.3, y: window.innerHeight * 0.38, duration: 0.75, ease: "power2.inOut", onUpdate: apply })
        .to(stateRef.current, { x: window.innerWidth * 0.72, y: window.innerHeight * 0.52, duration: 0.85, ease: "power2.inOut", onUpdate: apply })
        .to(stateRef.current, { r: 0, duration: 0.45, onUpdate: apply })
      return () => {
        tl.kill()
      }
    }
  }, [])

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced || !containerRef.current) return

      // Letters rise in one by one on load
      gsap.from(".hero-letter", {
        yPercent: 115,
        opacity: 0,
        duration: 0.7,
        stagger: 0.055,
        ease: "power3.out",
        delay: 0.15,
      })

      const layer = blueprintLayerRef.current

      // On scroll: camera pushes in slightly & blueprint circle expands toward the next scene
      const mm = gsap.matchMedia()
      mm.add("(min-width: 768px)", () => {
        gsap.to(".hero-depth-mascot", {
          scale: 1.06,
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })

        gsap.to(".hero-word-left", {
          xPercent: -26,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })

        gsap.to(".hero-word-right", {
          xPercent: 26,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })

        if (layer) {
          gsap.to(
            { progress: 0 },
            {
              progress: 1,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
                onUpdate: (self) => {
                  if (showBlueprint) return
                  if (self.progress > 0.25) {
                    const maxR = Math.hypot(window.innerWidth, window.innerHeight)
                    const p = (self.progress - 0.25) / 0.75
                    layer.style.setProperty("--x", "50%")
                    layer.style.setProperty("--y", "50%")
                    layer.style.setProperty("--r", `${p * maxR}px`)
                  }
                },
              },
            }
          )
        }
      })

      return () => mm.revert()
    },
    { scope: containerRef, dependencies: [showBlueprint] }
  )

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5

    // Subtle multi-depth pointer parallax
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.to(".hero-depth-name", {
        x: nx * -26,
        y: ny * -14,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      })
      gsap.to(".hero-depth-mascot", {
        x: nx * 14,
        y: ny * 8,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      })
    }

    if (showBlueprint) return
    xToRef.current?.(e.clientX - rect.left)
    yToRef.current?.(e.clientY - rect.top)
    rToRef.current?.(overMascotRef.current ? 255 : 185)
  }

  const handlePointerLeave = () => {
    gsap.to(".hero-depth-name, .hero-depth-mascot", {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
    })
    if (showBlueprint) return
    rToRef.current?.(0)
  }

  return (
    <section
      id="top"
      ref={containerRef}
      data-cursor="REVEAL"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[100svh] overflow-hidden"
    >
      <HeroScene
        variant="normal"
        showBlueprint={showBlueprint}
        onToggleBlueprint={onToggleBlueprint}
        onOpenCommand={onOpenCommand}
        onPointerEnterMascot={() => {
          overMascotRef.current = true
          if (!showBlueprint) rToRef.current?.(255)
        }}
        onPointerLeaveMascot={() => {
          overMascotRef.current = false
          if (!showBlueprint) rToRef.current?.(185)
        }}
      />

      {/* Stacked Blueprint Layer */}
      <div
        ref={blueprintLayerRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-25 ${
          showBlueprint ? "hero-mask-full" : "hero-mask"
        }`}
      >
        <HeroScene
          variant="blueprint"
          showBlueprint={showBlueprint}
          onToggleBlueprint={() => {}}
        />
      </div>

      {/* Interactive close button when full blueprint overlay is toggled */}
      {showBlueprint && (
        <button
          type="button"
          onClick={() => {
            sound.click()
            onToggleBlueprint()
          }}
          aria-pressed={true}
          className="fixed top-4 right-4 sm:top-5 sm:right-8 z-40 press-feedback font-mono-label text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[var(--blueprint-line)] text-[var(--blueprint)] font-medium shadow cursor-pointer"
        >
          Close blueprint
        </button>
      )}
    </section>
  )
}
