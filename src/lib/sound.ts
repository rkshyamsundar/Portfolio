// Lightweight synthesized Web Audio SFX engine.
// Off by default; never plays before explicit user enablement + interaction.

class SoundEngine {
  private ctx: AudioContext | null = null
  private enabled = false
  private listeners = new Set<(enabled: boolean) => void>()

  subscribe(fn: (enabled: boolean) => void) {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  isEnabled() {
    return this.enabled
  }

  setEnabled(next: boolean) {
    this.enabled = next
    if (next) {
      this.ensureContext()
      this.click()
    }
    this.listeners.forEach((fn) => fn(this.enabled))
  }

  toggle() {
    this.setEnabled(!this.enabled)
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  click() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = "triangle"
    osc.frequency.setValueAtTime(620, now)
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.045)
    gain.gain.setValueAtTime(0.06, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)
    osc.connect(gain).connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.055)
  }

  paper() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const duration = 0.09
    const bufferSize = Math.floor(ctx.sampleRate * duration)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize)
    }
    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = "bandpass"
    filter.frequency.setValueAtTime(1400, now)
    filter.Q.setValueAtTime(0.8, now)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.055, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    noise.connect(filter).connect(gain).connect(ctx.destination)
    noise.start(now)
  }

  stamp() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = "sine"
    osc.frequency.setValueAtTime(150, now)
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.11)
    gain.gain.setValueAtTime(0.14, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12)
    osc.connect(gain).connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.13)
  }
}

export const sound = new SoundEngine()
