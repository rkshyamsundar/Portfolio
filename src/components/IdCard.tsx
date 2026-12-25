import { useState } from "react"
import { motion } from "motion/react"
import {
  idCardAbout,
  idCardDates,
  idCardGithub,
  idCardHuggingFace,
  idCardLeetCode,
  idCardRole,
  idCardSubtitle,
  idCardTitle,
} from "../content"

export function IdCard() {
  const [flipped, setFlipped] = useState(false)

  const handleToggle = () => setFlipped((prev) => !prev)

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      handleToggle()
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <p className="text-lg sm:text-xl leading-relaxed text-[var(--ink)]/85 max-w-xl">
          {idCardAbout}
        </p>
        <p className="mt-6 font-mono-label text-xs uppercase tracking-wider text-[var(--ink)]/55">
          Click or press Enter on the badge to flip · Drag to swing
        </p>
      </div>

      <div className="flex flex-col items-center">
        {/* Lanyard strap */}
        <div className="w-6 h-12 bg-[var(--ink)] rounded-b-sm" aria-hidden="true" />
        <div className="w-10 h-3 bg-[var(--gold)] rounded-sm -mt-1 mb-1" aria-hidden="true" />

        <div className="w-full max-w-[300px]" style={{ perspective: "1000px" }}>
          <motion.div
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.25}
            whileTap={{ scale: 0.98 }}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            onClick={handleToggle}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-label={flipped ? "Show front of ID card" : "Flip ID card to view links"}
            className="relative w-full aspect-[3/4.3] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)] rounded-2xl"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Front face */}
            <div className="backface-hidden absolute inset-0 rounded-2xl bg-[var(--cream)] border border-[var(--ink)]/15 shadow-xl overflow-hidden flex flex-col">
              <div className="bg-[var(--ink)] text-[var(--paper)] px-5 py-3 flex items-center justify-between">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.2em]">
                  Student ID
                </span>
                <span className="font-mono-label text-[10px] text-[var(--gold)]">
                  {idCardDates}
                </span>
              </div>

              <div className="px-5 pt-4 flex-1 flex flex-col">
                <div className="w-full aspect-[760/900] max-h-[220px] rounded-lg overflow-hidden bg-[var(--paper)] border border-[var(--ink)]/10">
                  <img
                    src="./posters/id-portrait.webp"
                    alt={idCardTitle}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-xl uppercase tracking-wide text-[var(--ink)] leading-tight">
                    {idCardTitle}
                  </h3>
                  <p className="font-mono-label text-xs text-[var(--ink)]/65 mt-1">
                    {idCardSubtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Back face */}
            <div
              className="backface-hidden absolute inset-0 rounded-2xl blueprint-grid text-[var(--blueprint-line)] border border-[var(--blueprint-line)]/30 shadow-xl p-6 flex flex-col justify-between"
              style={{ transform: "rotateY(180deg)" }}
            >
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] opacity-70 mb-2">
                  Credentials
                </p>
                <p className="text-sm leading-snug font-medium">
                  {idCardRole}
                </p>

                <ul className="mt-5 space-y-2.5 font-mono-label text-xs">
                  <li>
                    <a
                      href={idCardGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="underline underline-offset-4 hover:text-white"
                    >
                      GitHub ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href={idCardLeetCode}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="underline underline-offset-4 hover:text-white"
                    >
                      LeetCode ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href={idCardHuggingFace}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="underline underline-offset-4 hover:text-white"
                    >
                      Hugging Face ↗
                    </a>
                  </li>
                </ul>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--blueprint-line)]/25">
                <span className="font-mono-label text-[10px] opacity-75">
                  github.com/rkshyamsundar
                </span>
                <div className="bg-white p-1.5 rounded shrink-0">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?data=https%3A%2F%2Fgithub.com%2Frkshyamsundar&size=120x120&format=png"
                    alt="QR code for GitHub profile"
                    loading="lazy"
                    className="w-16 h-16 block"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
