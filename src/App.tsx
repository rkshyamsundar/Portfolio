import { useEffect, useRef, useState } from "react"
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
import { SceneDivider } from "./components/SceneDivider"
import { CustomCursor } from "./components/CustomCursor"
import { SideRail } from "./components/SideRail"
import { CommandMenu } from "./components/CommandMenu"

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function App() {
  const progressRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const [showBlueprint, setShowBlueprint] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [openProjectSlug, setOpenProjectSlug] = useState<string | null>(null)

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true })

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.05,
      syncTouch: false,
    })
    lenisRef.current = lenis

    lenis.on("scroll", ScrollTrigger.update)

    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Ctrl+K / Cmd+K shortcut for command terminal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setCommandOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // Site-wide scroll progress bar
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

  const handleJump = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 0.9 })
    } else {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen paper-surface text-[var(--ink)] overflow-x-clip">
        {/* Scroll progress line */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[3px] bg-[var(--gold)] origin-left z-50 pointer-events-none"
          style={{ transform: "scaleX(0)" }}
        />

        <CustomCursor />
        <Loader />
        <SideRail onOpenCommand={() => setCommandOpen(true)} onJump={handleJump} />
        <CommandMenu
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onJump={handleJump}
          onToggleBlueprint={() => setShowBlueprint((v) => !v)}
          onOpenProject={(slug) => setOpenProjectSlug(slug)}
        />

        <main>
          {/* Scene 1: Hero (Paper -> Blueprint reveal) */}
          <Hero
            showBlueprint={showBlueprint}
            onToggleBlueprint={() => setShowBlueprint((v) => !v)}
            onOpenCommand={() => setCommandOpen(true)}
          />

          <SceneDivider from="paper" to="blueprint" variant="curve" />

          {/* Scene 2: Who Am I (Blueprint) */}
          <section id="about" className="blueprint-grid text-[var(--blueprint-line)] py-20 sm:py-28">
            <IdCard />
          </section>

          <SceneDivider from="blueprint" to="paper" variant="angle" />

          {/* Scene 3: Journey (Paper) */}
          <section id="journey" className="paper-surface text-[var(--ink)]">
            <Journey />
          </section>

          <SceneDivider from="paper" to="blueprint" variant="fold" />

          {/* Scene 4: Projects (Blueprint) */}
          <section id="projects" className="blueprint-grid text-[var(--blueprint-line)] py-20 sm:py-28">
            <Projects
              openSlug={openProjectSlug}
              onClearOpenSlug={() => setOpenProjectSlug(null)}
            />
          </section>

          <SceneDivider from="blueprint" to="paper" variant="angle" />

          {/* Scene 5: More Builds (Paper) */}
          <section id="more-builds" className="paper-surface text-[var(--ink)] py-20 sm:py-24">
            <MoreBuilds />
          </section>

          <SceneDivider from="paper" to="blueprint" variant="curve" />

          {/* Scene 6: Toolbox (Blueprint) */}
          <section id="toolbox" className="blueprint-grid text-[var(--blueprint-line)] py-20 sm:py-28">
            <Toolbox />
          </section>

          <SceneDivider from="blueprint" to="paper" variant="fold" />

          {/* Scene 7: Beyond Code (Paper) */}
          <section id="beyond-code" className="paper-surface text-[var(--ink)] py-20 sm:py-28">
            <BeyondCode />
          </section>

          <SceneDivider from="paper" to="blueprint" variant="angle" />

          {/* Scene 8: Contact (Blueprint finale) */}
          <section id="contact" className="w-full">
            <Contact />
          </section>
        </main>
      </div>
    </ErrorBoundary>
  )
}
