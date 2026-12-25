import { useEffect, useState } from "react"

const SESSION_KEY = "rk-shyam-loader-seen"

export function Loader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
    return sessionStorage.getItem(SESSION_KEY) !== "1"
  })
  const [drawing, setDrawing] = useState(false)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (!visible) return

    sessionStorage.setItem(SESSION_KEY, "1")

    const drawTimer = window.setTimeout(() => setDrawing(true), 50)
    const fadeTimer = window.setTimeout(() => setFading(true), 1200)
    const hideTimer = window.setTimeout(() => setVisible(false), 1750)

    return () => {
      window.clearTimeout(drawTimer)
      window.clearTimeout(fadeTimer)
      window.clearTimeout(hideTimer)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center blueprint-grid transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative h-[62svh] aspect-[1664/2496] overflow-hidden">
        <img
          src="./posters/hero-blueprint.webp"
          alt=""
          className="w-full h-full object-contain transition-[clip-path] duration-1000 ease-out"
          style={{
            clipPath: drawing ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
          }}
        />
      </div>
      <span className="mt-4 font-mono-label text-xs tracking-[0.22em] uppercase text-[var(--blueprint-line)]/80">
        Loading blueprint...
      </span>
    </div>
  )
}
