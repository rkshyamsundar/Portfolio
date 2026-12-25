import { projects } from "../content"

export function Projects() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map((project, index) => (
        <article
          key={project.key}
          className="group rounded-2xl border border-[var(--ink)]/15 bg-[var(--paper)] overflow-hidden transition-colors hover:border-[var(--blueprint)] focus-within:border-[var(--blueprint)]"
        >
          {/* Wireframe visual that switches to blueprint grid on hover/focus */}
          <div className="relative h-48 border-b border-[var(--ink)]/10 bg-[var(--cream)]/60 transition-colors duration-300 group-hover:bg-[var(--blueprint)] flex flex-col justify-between p-5 overflow-hidden">
            <div className="flex items-center justify-between font-mono-label text-[11px] uppercase tracking-wider text-[var(--ink)]/60 group-hover:text-[var(--blueprint-line)]/80">
              <span>0{index + 1} / {project.key}</span>
              <span>{project.date}</span>
            </div>

            <div
              aria-hidden="true"
              className="w-full flex-1 my-3 border border-dashed border-[var(--ink)]/25 group-hover:border-[var(--blueprint-line)]/50 rounded flex items-center justify-center"
            >
              <span className="font-callout text-2xl text-[var(--ink)]/45 group-hover:text-[var(--blueprint-line)]">
                {project.title}
              </span>
            </div>

            <div className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--ink)]/45 group-hover:text-[var(--blueprint-line)]/70">
              Wireframe preview
            </div>
          </div>

          <div className="p-6">
            <h3 className="font-display text-2xl uppercase tracking-wide text-[var(--ink)]">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink)]/75 mt-2">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono-label text-[11px] bg-[var(--cream)] border border-[var(--ink)]/10 rounded px-2 py-0.5 text-[var(--ink)]/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
