import { moreBuilds } from "../content"

export function MoreBuilds() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {moreBuilds.map((build) => (
        <article
          key={build.key}
          className="rounded-xl border border-[var(--ink)]/15 bg-[var(--cream)]/40 p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="font-mono-label text-xs uppercase tracking-wider text-[var(--gold)]">
                {build.date}
              </span>
              {build.label && (
                <span className="font-mono-label text-[10px] uppercase tracking-wider bg-[var(--gold)] text-[var(--paper)] rounded px-2 py-0.5">
                  {build.label}
                </span>
              )}
            </div>
            <h3 className="text-xl font-semibold text-[var(--ink)]">{build.title}</h3>
            <p className="text-sm text-[var(--ink)]/70 mt-2">{build.description}</p>
          </div>

          {build.tech && build.tech.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {build.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono-label text-[11px] bg-[var(--paper)] border border-[var(--ink)]/10 rounded px-2 py-0.5 text-[var(--ink)]/75"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  )
}
