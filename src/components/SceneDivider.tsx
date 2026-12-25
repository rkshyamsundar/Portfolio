interface SceneDividerProps {
  from: "paper" | "blueprint"
  to: "paper" | "blueprint"
  variant?: "angle" | "curve" | "fold"
}

export function SceneDivider({ from, to, variant = "angle" }: SceneDividerProps) {
  const topColor = from === "paper" ? "var(--paper)" : "var(--blueprint)"
  const bottomColor = to === "paper" ? "var(--paper)" : "var(--blueprint)"

  const paths = {
    angle: "M0,48 L1440,6 L1440,64 L0,64 Z",
    curve: "M0,40 Q360,0 720,38 T1440,26 L1440,64 L0,64 Z",
    fold: "M0,12 L480,52 L960,10 L1440,46 L1440,64 L0,64 Z",
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-12 sm:h-16 -my-px overflow-hidden pointer-events-none"
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path d={paths[variant]} fill={bottomColor} />
        <path
          d={paths[variant].replace(" L1440,64 L0,64 Z", "")}
          fill="none"
          stroke={to === "blueprint" ? "rgba(220,232,255,0.45)" : "rgba(23,23,23,0.18)"}
          strokeWidth="1.5"
          strokeDasharray={to === "blueprint" ? "8 6" : "none"}
        />
      </svg>
    </div>
  )
}
