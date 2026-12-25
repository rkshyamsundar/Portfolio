import { toolboxGroups } from "../content"

export function Toolbox() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {toolboxGroups.map((group) => (
        <div
          key={group.label}
          className="rounded-2xl border border-[var(--ink)]/12 bg-[var(--cream)]/35 p-6"
        >
          <h3 className="font-display text-2xl uppercase tracking-wide text-[var(--ink)] mb-5">
            {group.label}
          </h3>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="font-mono-label text-xs bg-[var(--paper)] border border-[var(--ink)]/15 rounded-md px-3 py-1.5 text-[var(--ink)]/85 hover:border-[var(--gold)] transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
