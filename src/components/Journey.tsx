import { journeyEntries } from "../content"

const coursework = [
  "Data Structures & Applications",
  "Operating Systems",
  "OOP with Java",
  "Logic Design & Computer Organization",
  "Statistics & Probability Distributions",
]

export function Journey() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-6">
        {journeyEntries.map((entry) => (
          <div
            key={entry.key}
            className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 pb-6 border-b border-[var(--ink)]/10"
          >
            <span className="font-mono-label text-xs uppercase tracking-wider text-[var(--gold)] sm:w-44 shrink-0">
              {entry.date}
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-[var(--ink)]">{entry.title}</h3>
              {entry.description && (
                <p className="text-sm text-[var(--ink)]/65 mt-1">{entry.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <aside className="rounded-2xl bg-[var(--cream)] border border-[var(--ink)]/10 p-6 h-fit">
        <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-3">
          Education
        </p>
        <h3 className="font-display text-2xl uppercase tracking-wide">
          B.E. Computer Science
        </h3>
        <p className="text-sm text-[var(--ink)]/70 mt-1">
          RNS Institute of Technology · 2nd year, 3rd semester
        </p>

        <dl className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-[var(--ink)]/10">
          <div>
            <dt className="font-mono-label text-[10px] uppercase text-[var(--ink)]/55">CGPA</dt>
            <dd className="font-display text-2xl text-[var(--ink)]">8.43</dd>
          </div>
          <div>
            <dt className="font-mono-label text-[10px] uppercase text-[var(--ink)]/55">Sem 1</dt>
            <dd className="font-display text-2xl text-[var(--ink)]">8.0</dd>
          </div>
          <div>
            <dt className="font-mono-label text-[10px] uppercase text-[var(--ink)]/55">Sem 2</dt>
            <dd className="font-display text-2xl text-[var(--ink)]">8.85</dd>
          </div>
        </dl>

        <div className="mt-6 pt-5 border-t border-[var(--ink)]/10">
          <p className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--ink)]/55 mb-3">
            Coursework
          </p>
          <ul className="space-y-1.5 text-sm text-[var(--ink)]/80">
            {coursework.map((course) => (
              <li key={course}>· {course}</li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}
