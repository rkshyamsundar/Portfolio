import { useEffect, useRef } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import Lenis from "lenis"
import { useGSAP } from "@gsap/react"
import { Hero } from "./components/HeroScene"
import { Loader } from "./components/Loader"
import { IdCard } from "./components/IdCard"
import { Journey } from "./components/Journey"
import { Projects } from "./components/Projects"
import { MoreBuilds } from "./components/MoreBuilds"
import { Toolbox } from "./components/Toolbox"
import { BeyondCode } from "./components/BeyondCode"
import { Contact } from "./components/Contact"
import { ErrorBoundary } from "./components/ErrorBoundary"

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function App() {
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true })

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.1,
      syncTouch: false,
    })

    lenis.on("scroll", ScrollTrigger.update)

    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (!progressRef.current) return
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      progressRef.current.style.transform = `scaleX(${ratio})`
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)] overflow-x-clip">
        {/* Site-wide scroll progress line */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[3px] bg-[var(--gold)] origin-left z-40 pointer-events-none"
          style={{ transform: "scaleX(0)" }}
        />

        <Loader />

        <main>
          <Hero />

          <section id="about" className="py-20 sm:py-28 border-t border-[var(--ink)]/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-3">
                01 / Profile
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight mb-10">
                Who am I
              </h2>
              <IdCard />
            </div>
          </section>

          <section id="journey" className="py-20 sm:py-28 border-t border-[var(--ink)]/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-3">
                02 / Timeline
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight mb-10">
                Journey
              </h2>
              <Journey />
            </div>
          </section>

          <section id="projects" className="py-20 sm:py-28 border-t border-[var(--ink)]/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-3">
                03 / Selected Work
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight mb-10">
                Projects
              </h2>
              <Projects />
            </div>
          </section>

          <section id="more-builds" className="py-20 sm:py-28 border-t border-[var(--ink)]/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-3">
                04 / Archive
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight mb-10">
                More Builds
              </h2>
              <MoreBuilds />
            </div>
          </section>

          <section id="toolbox" className="py-20 sm:py-28 border-t border-[var(--ink)]/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-3">
                05 / Parts
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight mb-10">
                Toolbox
              </h2>
              <Toolbox />
            </div>
          </section>

          <section id="beyond-code" className="py-20 sm:py-28 border-t border-[var(--ink)]/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-3">
                06 / Offline
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight mb-10">
                Beyond Code
              </h2>
              <BeyondCode />
            </div>
          </section>

          <section id="contact" className="py-20 sm:py-28 border-t border-[var(--ink)]/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-3">
                07 / Connect
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight mb-10">
                Let's build something.
              </h2>
              <Contact />
            </div>
          </section>
        </main>
      </div>
    </ErrorBoundary>
  )
}
