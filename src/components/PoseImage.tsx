import { useState } from "react"

export type PoseName =
  | "hero-main"
  | "hero-blueprint"
  | "pose-card"
  | "pose-walk"
  | "pose-point"
  | "pose-laptop"
  | "pose-wave"

// Calibrated from assets/source/*.png (all 1664x2496) so head size stays consistent
// across poses and feet/seat line up cleanly.
export const POSE_CALIBRATION: Record<
  PoseName,
  { scale: number; bottomOffsetPct: number; origin: string }
> = {
  "hero-main": { scale: 1.0, bottomOffsetPct: 3.0, origin: "bottom center" },
  "hero-blueprint": { scale: 1.0, bottomOffsetPct: 3.0, origin: "bottom center" },
  "pose-card": { scale: 1.0, bottomOffsetPct: 5.3, origin: "bottom center" },
  "pose-walk": { scale: 1.01, bottomOffsetPct: 6.0, origin: "bottom center" },
  "pose-point": { scale: 1.03, bottomOffsetPct: 4.6, origin: "bottom center" },
  // Seated laptop framing is much closer (head 550px vs 399px)
  "pose-laptop": { scale: 0.725, bottomOffsetPct: 10.4, origin: "bottom center" },
  "pose-wave": { scale: 1.0, bottomOffsetPct: 5.0, origin: "bottom center" },
}

interface PoseImageProps {
  pose: PoseName
  alt?: string
  className?: string
  eager?: boolean
}

export function PoseImage({ pose, alt = "", className = "", eager = false }: PoseImageProps) {
  const [src, setSrc] = useState(`./posters/${pose}.webp`)
  const cal = POSE_CALIBRATION[pose]

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      onError={() => {
        if (src !== "./posters/hero-main.webp") {
          setSrc("./posters/hero-main.webp")
        }
      }}
      className={`select-none pointer-events-none block object-contain object-bottom ${className}`}
      style={{
        transform: `translateY(${cal.bottomOffsetPct}%) scale(${cal.scale})`,
        transformOrigin: cal.origin,
      }}
    />
  )
}
