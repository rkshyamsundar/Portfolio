import { useRef, type ReactNode } from "react"
import gsap from "gsap"
import { sound } from "../lib/sound"

interface MagneticButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  className?: string
  cursorLabel?: string
  ariaLabel?: string
  external?: boolean
  strength?: number
}

export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  cursorLabel = "OPEN",
  ariaLabel,
  external = false,
  strength = 0.28,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = el.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength
    gsap.to(el, { x: dx, y: dy, duration: 0.22, ease: "power2.out", overwrite: "auto" })
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)", overwrite: "auto" })
  }

  const handleClick = () => {
    sound.click()
    onClick?.()
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      data-cursor={cursorLabel}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={handleClick}
          aria-label={ariaLabel}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={`press-feedback inline-flex items-center justify-center ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          aria-label={ariaLabel}
          className={`press-feedback inline-flex items-center justify-center cursor-pointer ${className}`}
        >
          {children}
        </button>
      )}
    </div>
  )
}
