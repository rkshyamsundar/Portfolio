import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"
import { idCardAbout, idCardTitle, projects, sceneList } from "../content"
import { sound } from "../lib/sound"

interface CommandMenuProps {
  open: boolean
  onClose: () => void
  onJump: (id: string) => void
  onToggleBlueprint: () => void
  onOpenProject?: (slug: string) => void
}

const INITIAL_LOGS = [
  "RK.SYS terminal ready. Type 'help' for commands.",
]

export function CommandMenu({
  open,
  onClose,
  onJump,
  onToggleBlueprint,
  onOpenProject,
}: CommandMenuProps) {
  const [input, setInput] = useState("")
  const [logs, setLogs] = useState<string[]>(INITIAL_LOGS)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 20)
      return () => window.clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null

  const pushLog = (...lines: string[]) => setLogs((prev) => [...prev, ...lines])

  const runCommand = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    sound.click()
    const lower = cmd.toLowerCase()
    pushLog(`> ${cmd}`)

    if (lower === "help") {
      pushLog(
        "Commands: help, about, projects, open <name>, blueprint, sound on, sound off, clear",
        "Scenes: " + sceneList.map((s) => s.id).join(", ")
      )
    } else if (lower === "about") {
      pushLog(idCardAbout)
      onJump("about")
      onClose()
    } else if (lower === "projects") {
      pushLog("Projects: " + projects.map((p) => p.title).join(" · "))
      onJump("projects")
      onClose()
    } else if (lower.startsWith("open ")) {
      const target = lower.slice(5).trim()
      const project = projects.find(
        (p) => p.slug.includes(target) || p.title.toLowerCase().includes(target)
      )
      if (project) {
        pushLog(`Opening ${project.title}...`)
        onJump("projects")
        onOpenProject?.(project.slug)
        onClose()
        return
      }
      const scene = sceneList.find(
        (s) => s.id.includes(target) || s.label.toLowerCase().includes(target)
      )
      if (scene) {
        pushLog(`Jumping to ${scene.label}...`)
        onJump(scene.id)
        onClose()
        return
      }
      pushLog(`Not found: "${target}". Try 'projects' or 'help'.`)
    } else if (lower === "blueprint") {
      onToggleBlueprint()
      pushLog("Toggled hero blueprint overlay.")
      onJump("top")
      onClose()
    } else if (lower === "sound on") {
      sound.setEnabled(true)
      pushLog("Audio feedback enabled.")
    } else if (lower === "sound off") {
      sound.setEnabled(false)
      pushLog("Audio feedback muted.")
    } else if (lower === "clear") {
      setLogs(INITIAL_LOGS)
    } else if (lower === "whoami") {
      pushLog(`${idCardTitle} — B.E. CSE @ RNSIT, Bengaluru (2025–2029).`)
    } else if (lower === "coffee") {
      pushLog("Brewing filter coffee... [██████████] 100%")
    } else {
      pushLog(`Unknown command: "${cmd}". Type 'help' for options.`)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl blueprint-grid border border-[var(--blueprint-line)]/35 shadow-2xl overflow-hidden text-[var(--blueprint-line)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--blueprint-line)]/20 bg-[var(--blueprint)]/80">
          <span className="font-mono-label text-xs uppercase tracking-[0.2em]">
            RK.SYS // Command Terminal
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="p-1 rounded hover:bg-white/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick action chips */}
        <div className="flex flex-wrap gap-1.5 px-4 pt-3">
          {["about", "projects", "blueprint", "sound on", "clear"].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="font-mono-label text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border border-[var(--blueprint-line)]/30 hover:bg-[var(--blueprint-line)] hover:text-[var(--blueprint)] transition-colors cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output log */}
        <div className="max-h-56 overflow-y-auto px-4 py-3 font-mono-label text-xs leading-relaxed space-y-1.5">
          {logs.map((line, i) => (
            <p
              key={i}
              className={line.startsWith(">") ? "text-[var(--cream)]" : "text-[var(--blueprint-line)]/85"}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            runCommand(input)
            setInput("")
          }}
          className="flex items-center gap-2 px-4 py-3 border-t border-[var(--blueprint-line)]/20 bg-[var(--blueprint)]/90"
        >
          <span className="font-mono-label text-sm text-[var(--gold)]">{">"}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (help, open droneland, blueprint...)"
            className="flex-1 bg-transparent font-mono-label text-xs text-[var(--blueprint-line)] placeholder:text-[var(--blueprint-line)]/45 outline-none"
          />
          <button
            type="submit"
            className="font-mono-label text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[var(--gold)] text-[var(--ink)] font-medium cursor-pointer"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  )
}
