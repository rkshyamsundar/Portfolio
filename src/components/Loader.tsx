import { useEffect } from "react"

declare global {
  interface Window {
    __rkIntroDone?: boolean
  }
}

const HERO_IMAGES = ["./posters/hero-main.webp", "./posters/hero-blueprint.webp"]

function preloadHeroImages(): Promise<void> {
  const loads = HERO_IMAGES.map(
    (src) =>
      new Promise<void>((resolve) => {
        const img = new Image()
        img.onload = () => resolve()
        img.onerror = () => resolve()
        img.src = src
        if (img.complete) resolve()
      })
  )
  return Promise.all(loads).then(() => undefined)
}

export function Loader() {
  useEffect(() => {
    const curtain = document.getElementById("rk-intro-curtain")
    const skipBtn = document.getElementById("rk-intro-skip")

    const unlockScroll = () => {
      document.documentElement.style.overflow = ""
      document.body.style.overflow = ""
    }

    if (!curtain || curtain.classList.contains("is-hidden") || window.__rkIntroDone) {
      unlockScroll()
      window.__rkIntroDone = true
      window.dispatchEvent(new CustomEvent("rk-intro-complete"))
      return
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let exited = false
    let cleanupTimer = 0
    let hardCapTimer = 0

    const finish = (instant = false) => {
      if (exited) return
      exited = true
      window.clearTimeout(hardCapTimer)
      window.removeEventListener("keydown", onKeyDown)
      curtain.removeEventListener("click", onCurtainClick)
      skipBtn?.removeEventListener("click", onSkipClick)

      // Notify Hero to scale from 1.08 -> 1 as curtain uncovers it
      window.dispatchEvent(new CustomEvent("rk-intro-start-exit", { detail: { instant } }))

      if (reduced || instant) {
        curtain.classList.add("is-fading")
        cleanupTimer = window.setTimeout(() => {
          curtain.classList.add("is-hidden")
          unlockScroll()
          window.__rkIntroDone = true
          window.dispatchEvent(new CustomEvent("rk-intro-complete"))
        }, instant ? 220 : 440)
      } else {
        curtain.classList.add("is-exiting")
        cleanupTimer = window.setTimeout(() => {
          curtain.classList.add("is-hidden")
          unlockScroll()
          window.__rkIntroDone = true
          window.dispatchEvent(new CustomEvent("rk-intro-complete"))
        }, 860)
      }
    }

    const onKeyDown = () => finish(true)
    const onCurtainClick = () => finish(true)
    const onSkipClick = (e: Event) => {
      e.stopPropagation()
      finish(true)
    }

    window.addEventListener("keydown", onKeyDown)
    curtain.addEventListener("click", onCurtainClick)
    skipBtn?.addEventListener("click", onSkipClick)

    // Hard safety cap: never wait longer than 4 seconds
    hardCapTimer = window.setTimeout(() => finish(false), 4000)

    if (reduced) {
      // Reduced motion: show finished name briefly, then fade
      const t = window.setTimeout(() => finish(false), 650)
      return () => {
        window.clearTimeout(t)
        window.clearTimeout(hardCapTimer)
        window.clearTimeout(cleanupTimer)
        window.removeEventListener("keydown", onKeyDown)
        curtain.removeEventListener("click", onCurtainClick)
        skipBtn?.removeEventListener("click", onSkipClick)
        unlockScroll()
      }
    }

    // Normal motion: lift curtain when BOTH (~2s write + short pause) AND hero images are ready
    const minWritePromise = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 2250)
    })

    Promise.all([minWritePromise, preloadHeroImages()]).then(() => {
      finish(false)
    })

    return () => {
      window.clearTimeout(hardCapTimer)
      window.clearTimeout(cleanupTimer)
      window.removeEventListener("keydown", onKeyDown)
      curtain.removeEventListener("click", onCurtainClick)
      skipBtn?.removeEventListener("click", onSkipClick)
      unlockScroll()
    }
  }, [])

  // The DOM overlay itself lives in index.html so there is zero white flash before JS loads
  return null
}
