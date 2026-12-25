import { useEffect, useRef, useState } from "react"
import gsap from "gsap"

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState("")
  const [active, setActive] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduced) return

    document.body.classList.add("has-custom-cursor")

    const el = dotRef.current
    if (!el) return

    const xTo = gsap.quickTo(el, "x", { duration: 0.16, ease: "power3.out" })
    const yTo = gsap.quickTo(el, "y", { duration: 0.16, ease: "power3.out" })

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
      if (!active) setActive(true)

      const target = e.target as HTMLElement | null
      const cursorHost = target?.closest<HTMLElement>("[data-cursor]")
      if (cursorHost) {
        setLabel(cursorHost.getAttribute("data-cursor") ?? "")
      } else if (target?.closest("a, button, [role='button']")) {
        setLabel("CLICK")
      } else {
        setLabel("")
      }
    }

    const onLeave = () => setActive(false)

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)

    return () => {
      document.body.classList.remove("has-custom-cursor")
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [active])

  const hasLabel = label.length > 0

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`hidden md:flex pointer-events-none fixed top-0 left-0 z-[80] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,opacity,border-color] duration-150 ${
        active ? "opacity-100" : "opacity-0"
      } ${
        hasLabel
          ? "h-14 w-14 bg-[var(--ink)]/90 border-[var(--gold)] text-[var(--cream)]"
          : "h-4 w-4 bg-[var(--gold)]/85 border-[var(--paper)]/70"
      }`}
    >
      {hasLabel && (
        <span className="font-mono-label text-[9px] tracking-[0.14em] uppercase font-medium">
          {label}
        </span>
      )}
    </div>
  )
}
