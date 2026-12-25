import { useEffect, useState } from "react"
import { Terminal, Volume2, VolumeX } from "lucide-react"
import { sceneList } from "../content"
import { sound } from "../lib/sound"

interface SideRailProps {
  onOpenCommand: () => void
  onJump: (id: string) => void
}

export function SideRail({ onOpenCommand, onJump }: SideRailProps) {
  const [activeId, setActiveId] = useState("top")
  const [soundOn, setSoundOn] = useState(sound.isEnabled())

  useEffect(() => {
    return sound.subscribe(setSoundOn)
  }, [])

  useEffect(() => {
    const sections = sceneList
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { threshold: [0.25, 0.55] }
    )

    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const activeTheme = sceneList.find((s) => s.id === activeId)?.theme ?? "paper"
  const onBlueprint = activeTheme === "blueprint"

  return (
    <>
      {/* Scene jump rail (desktop) */}
      <nav
        aria-label="Scene navigation"
        className={`hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 px-2 py-3 rounded-full border backdrop-blur-sm transition-colors duration-200 ${
          onBlueprint
            ? "bg-[var(--blueprint)]/70 border-[var(--blueprint-line)]/25 text-[var(--blueprint-line)]"
            : "bg-[var(--paper)]/80 border-[var(--ink)]/15 text-[var(--ink)]"
        }`}
      >
        {sceneList.map((scene) => {
          const isActive = scene.id === activeId
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => {
                sound.click()
                onJump(scene.id)
              }}
              aria-current={isActive ? "true" : undefined}
              title={scene.label}
              className="group flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)] rounded-full"
            >
              <span
                className={`font-mono-label text-[9px] uppercase tracking-wider transition-opacity ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-75"
                }`}
              >
                {scene.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isActive
                    ? "w-2.5 h-2.5 bg-[var(--gold)]"
                    : onBlueprint
                    ? "w-1.5 h-1.5 bg-[var(--blueprint-line)]/45 group-hover:bg-[var(--blueprint-line)]"
                    : "w-1.5 h-1.5 bg-[var(--ink)]/30 group-hover:bg-[var(--ink)]"
                }`}
              />
            </button>
          )
        })}
      </nav>

      {/* Bottom-left persistent controls (Sound + Command Menu) */}
      <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => sound.toggle()}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Mute interface sounds" : "Enable interface sounds"}
          className={`press-feedback inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-[11px] font-mono-label uppercase tracking-wider backdrop-blur-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)] ${
            onBlueprint
              ? "bg-[var(--blueprint)]/80 border-[var(--blueprint-line)]/30 text-[var(--blueprint-line)] hover:border-[var(--blueprint-line)]"
              : "bg-[var(--paper)]/85 border-[var(--ink)]/20 text-[var(--ink)] hover:border-[var(--ink)]"
          }`}
        >
          {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{soundOn ? "Sound on" : "Sound off"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.click()
            onOpenCommand()
          }}
          aria-label="Open command menu (Ctrl+K)"
          className={`press-feedback inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-[11px] font-mono-label uppercase tracking-wider backdrop-blur-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)] ${
            onBlueprint
              ? "bg-[var(--blueprint)]/80 border-[var(--blueprint-line)]/30 text-[var(--blueprint-line)] hover:border-[var(--blueprint-line)]"
              : "bg-[var(--paper)]/85 border-[var(--ink)]/20 text-[var(--ink)] hover:border-[var(--ink)]"
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Ctrl K</span>
        </button>
      </div>
    </>
  )
}
