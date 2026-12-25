import {
  contactEmail,
  contactGitHub,
  contactHuggingFace,
  contactLeetCode,
  contactLinkedIn,
} from "../content"

const isVisibleValue = (val: string) => Boolean(val) && !val.toUpperCase().includes("TODO")

export function Contact() {
  const links = [
    { label: "Email", value: contactEmail, href: `mailto:${contactEmail}` },
    { label: "LinkedIn", value: contactLinkedIn, href: contactLinkedIn },
    { label: "GitHub", value: contactGitHub, href: contactGitHub },
    { label: "LeetCode", value: contactLeetCode, href: contactLeetCode },
    { label: "Hugging Face", value: contactHuggingFace, href: contactHuggingFace },
  ].filter((item) => isVisibleValue(item.value))

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
      <div className="flex flex-wrap gap-3">
        {links.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="font-mono-label text-xs uppercase tracking-wider px-5 py-3 rounded-full border border-[var(--ink)]/25 bg-[var(--cream)]/50 text-[var(--ink)] hover:bg-[var(--blueprint)] hover:text-[var(--blueprint-line)] hover:border-[var(--blueprint)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
          >
            {item.label} ↗
          </a>
        ))}
      </div>

      <p className="font-mono-label text-xs text-[var(--ink)]/55">
        RK Shyam · Bengaluru, India
      </p>
    </div>
  )
}
