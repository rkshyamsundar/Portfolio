import fs from "node:fs"
import path from "node:path"
import sharp from "sharp"

const sourceDir = "./assets/source"
const outputDir = "./public/posters"

fs.mkdirSync(outputDir, { recursive: true })

const files = [
  "hero-main",
  "hero-blueprint",
  "pose-card",
  "pose-walk",
  "pose-point",
  "pose-laptop",
  "pose-wave",
]

async function main() {
  for (const name of files) {
    const src = path.join(sourceDir, `${name}.png`)
    const out = path.join(outputDir, `${name}.webp`)
    if (!fs.existsSync(src)) {
      console.log(`Skipped missing ${src}`)
      continue
    }
    await sharp(src)
      .webp({ quality: 90, alphaQuality: 100 })
      .toFile(out)
    console.log(`Created ${name}.webp`)
  }

  // Crop id-portrait from hero-main: left 440, top 90, width 760, height 900
  const heroSrc = path.join(sourceDir, "hero-main.png")
  if (fs.existsSync(heroSrc)) {
    await sharp(heroSrc)
      .extract({ left: 440, top: 90, width: 760, height: 900 })
      .webp({ quality: 90, alphaQuality: 100 })
      .toFile(path.join(outputDir, "id-portrait.webp"))
    console.log("Created id-portrait.webp")
  }
}

main().catch((err) => {
  console.error("Error:", err)
  process.exit(1)
})
