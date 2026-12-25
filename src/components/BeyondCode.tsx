import { beyondCodeStamps } from "../content"

const interests = [
  { key: "watch-collecting", title: "Watch collecting", note: "Minimalist & classic designs" },
  { key: "mobile-photography", title: "Mobile photography", note: "Film-simulation presets" },
  { key: "anime-manga", title: "Anime & manga", note: "Stories & art direction" },
  { key: "custom-pixel-art", title: "Custom pixel art", note: "Original sprites & icons" },
]

export function BeyondCode() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div>
        <h3 className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-5">
          Certificate stamps
        </h3>
        <ul className="space-y-4">
          {beyondCodeStamps.map((stamp) => (
            <li
              key={stamp.key}
              className="rounded-xl border border-dashed border-[var(--ink)]/25 bg-[var(--cream)]/40 px-5 py-4 text-sm text-[var(--ink)]/85"
            >
              {stamp.title}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-5">
          Interests
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {interests.map((interest) => (
            <div
              key={interest.key}
              className="rounded-xl border border-[var(--ink)]/12 bg-[var(--paper)] p-5 transition-transform hover:-translate-y-0.5"
            >
              <p className="font-semibold text-[var(--ink)]">{interest.title}</p>
              <p className="text-xs text-[var(--ink)]/60 mt-1">{interest.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
