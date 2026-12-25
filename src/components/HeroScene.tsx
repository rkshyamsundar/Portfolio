import { useRef, useState, useEffect } from "react"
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

export interface HeroSceneProps {
  variant: "normal" | "blueprint"
  showBlueprint: boolean
  onToggleBlueprint: () => void
  onPointerEnterMascot?: () => void
  onPointerLeaveMascot?: () => void
}

export function HeroScene({
  variant,
  showBlueprint,
  onToggleBlueprint,
  onPointerEnterMascot,
  onPointerLeaveMascot,
}: HeroSceneProps) {
  const isBlueprint = variant === "blueprint"

  return (
    <div
      className={`relative w-full h-[100svh] overflow-hidden select-none ${
        isBlueprint
          ? "blueprint-grid text-[var(--blueprint-line)]"
          : "bg-[var(--paper)] text-[var(--ink)]"
      }`}
    >
      {/* Giant RK SHYAM wordmark behind the mascot */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[14svh] sm:top-[16svh] flex flex-col sm:flex-row items-center justify-center leading-[0.84] tracking-[-0.02em] z-10 px-2"
      >
        <span
          className={`hero-word-left font-display uppercase text-[28vw] sm:text-[18vw] lg:text-[17vw] ${
            isBlueprint ? "blueprint-outline-text" : "text-[var(--ink)]"
          }`}
        >
          RK
        </span>
        <span className="hidden sm:inline-block w-[4vw]" aria-hidden="true" />
        <span
          className={`hero-word-right font-display uppercase text-[28vw] sm:text-[18vw] lg:text-[17vw] ${
            isBlueprint ? "blueprint-outline-text" : "text-[var(--ink)]"
          }`}
        >
          SHYAM
        </span>
      </div>

      {/* Measurement line in blueprint variant */}
      {isBlueprint && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 sm:inset-x-12 top-[13svh] flex items-center gap-2 text-[10px] font-mono-label text-[var(--blueprint-line)]/70 z-10"
        >
          <span className="h-3 border-l border-[var(--blueprint-line)]/70" />
          <span className="flex-1 border-t border-dashed border-[var(--blueprint-line)]/60" />
          <span>100vw · display/anton</span>
          <span className="flex-1 border-t border-dashed border-[var(--blueprint-line)]/60" />
          <span className="h-3 border-r border-[var(--blueprint-line)]/70" />
        </div>
      )}

      {/* Storyboard frames at the sides (blueprint only, desktop/tablet) */}
      {isBlueprint && (
        <div aria-hidden="true" className="hidden md:block pointer-events-none">
          {storyboardFrames.map((frame, i) => {
            const positions = [
              "left-8 top-[38svh]",
              "right-8 top-[34svh]",
              "right-12 top-[60svh]",
            ]
            return (
              <div
                key={frame.key}
                className={`absolute ${positions[i]} z-10 w-28 border border-dashed border-[var(--blueprint-line)]/60 p-2 bg-[var(--blueprint)]/50`}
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

      {/* Mascot image container - identical box in both variants */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center z-20 pointer-events-none">
        <div
          className="relative h-[84svh] sm:h-[92svh] max-w-[100vw] aspect-[1664/2496]"
          onPointerEnter={isBlueprint ? undefined : onPointerEnterMascot}
          onPointerLeave={isBlueprint ? undefined : onPointerLeaveMascot}
          style={{ pointerEvents: isBlueprint ? "none" : "auto" }}
        >
          {/* Soft floor shadow in normal variant */}
          {!isBlueprint && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-[58%] h-6 rounded-full bg-black/20 blur-xl"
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

        <button
          type="button"
          onClick={isBlueprint ? undefined : onToggleBlueprint}
          aria-pressed={isBlueprint ? undefined : showBlueprint}
          tabIndex={isBlueprint ? -1 : 0}
          className={`font-mono-label text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
            isBlueprint
              ? "border border-[var(--blueprint-line)] text-[var(--blueprint-line)]"
              : showBlueprint
              ? "bg-[var(--blueprint)] text-[var(--blueprint-line)] border border-[var(--blueprint)]"
              : "border border-[var(--ink)]/25 bg-[var(--paper)]/80 text-[var(--ink)] hover:border-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
          }`}
        >
          {showBlueprint && !isBlueprint ? "Close blueprint" : heroViewBlueprintLabel}
        </button>
      </header>

      {/* Bottom metadata row */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-4 sm:px-8 pb-4 sm:pb-6 gap-4">
        <p
          className={`font-mono-label text-[11px] sm:text-xs max-w-[190px] sm:max-w-none leading-snug ${
            isBlueprint
              ? "border border-dashed border-[var(--blueprint-line)]/50 px-2 py-1 text-[var(--blueprint-line)]/90"
              : "text-[var(--ink)]/80"
          }`}
        >
          {heroSubtitle}
        </p>

        <div
          className={`hidden sm:flex flex-col items-center gap-1 font-mono-label text-[10px] uppercase tracking-[0.2em] mb-1 ${
            isBlueprint ? "text-[var(--blueprint-line)]/70" : "text-[var(--ink)]/55"
          }`}
        >
          <span>Scroll</span>
          <span className="inline-block w-px h-5 bg-current animate-pulse" />
        </div>

        <p
          className={`font-mono-label text-[11px] sm:text-xs text-right leading-snug ${
            isBlueprint
              ? "border border-dashed border-[var(--blueprint-line)]/50 px-2 py-1 text-[var(--blueprint-line)]/90"
              : "text-[var(--ink)]/80"
          }`}
        >
          {heroLocation}
        </p>
      </div>
    </div>
  )
}

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const blueprintLayerRef = useRef<HTMLDivElement>(null)
  const [showBlueprint, setShowBlueprint] = useState(false)
  const overMascotRef = useRef(false)
  const xToRef = useRef<gsap.QuickToFunc | null>(null)
  const yToRef = useRef<gsap.QuickToFunc | null>(null)
  const rToRef = useRef<gsap.QuickToFunc | null>(null)

  useEffect(() => {
    const layer = blueprintLayerRef.current
    if (!layer) return
    const state = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.45, r: 0 }

    const apply = () => {
      layer.style.setProperty("--x", `${state.x}px`)
      layer.style.setProperty("--y", `${state.y}px`)
      layer.style.setProperty("--r", `${state.r}px`)
    }
    apply()

    xToRef.current = gsap.quickTo(state, "x", { duration: 0.25, ease: "power2.out", onUpdate: apply })
    yToRef.current = gsap.quickTo(state, "y", { duration: 0.25, ease: "power2.out", onUpdate: apply })
    rToRef.current = gsap.quickTo(state, "r", { duration: 0.3, ease: "power2.out", onUpdate: apply })

    // One gentle automatic sweep on touch devices when reduced motion is off
    const isTouch = window.matchMedia("(hover: none)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (isTouch && !reduced) {
      const tl = gsap.timeline({ delay: 1.8 })
      tl.to(state, { r: 140, duration: 0.4, onUpdate: apply })
        .to(state, { x: window.innerWidth * 0.3, y: window.innerHeight * 0.35, duration: 0.8, ease: "power2.inOut", onUpdate: apply })
        .to(state, { x: window.innerWidth * 0.7, y: window.innerHeight * 0.55, duration: 0.9, ease: "power2.inOut", onUpdate: apply })
        .to(state, { r: 0, duration: 0.5, onUpdate: apply })
      return () => {
        tl.kill()
      }
    }
  }, [])

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced || !containerRef.current) return

      gsap.to(".hero-word-left", {
        xPercent: -24,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })

      gsap.to(".hero-word-right", {
        xPercent: 24,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
    },
    { scope: containerRef }
  )

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (showBlueprint) return
    const rect = e.currentTarget.getBoundingClientRect()
    xToRef.current?.(e.clientX - rect.left)
    yToRef.current?.(e.clientY - rect.top)
    rToRef.current?.(overMascotRef.current ? 250 : 180)
  }

  const handlePointerLeave = () => {
    if (showBlueprint) return
    rToRef.current?.(0)
  }

  return (
    <section
      id="top"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[100svh] overflow-hidden cursor-crosshair"
    >
      <HeroScene
        variant="normal"
        showBlueprint={showBlueprint}
        onToggleBlueprint={() => setShowBlueprint((v) => !v)}
        onPointerEnterMascot={() => {
          overMascotRef.current = true
          if (!showBlueprint) rToRef.current?.(250)
        }}
        onPointerLeaveMascot={() => {
          overMascotRef.current = false
          if (!showBlueprint) rToRef.current?.(180)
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

      {/* Interactive toggle button on top so clicking it works even when blueprint layer is shown */}
      {showBlueprint && (
        <button
          type="button"
          onClick={() => setShowBlueprint(false)}
          aria-pressed={true}
          className="fixed top-4 right-4 sm:top-5 sm:right-8 z-40 font-mono-label text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[var(--blueprint-line)] text-[var(--blueprint)] font-medium shadow cursor-pointer"
        >
          Close blueprint
        </button>
      )}
    </section>
  )
}
