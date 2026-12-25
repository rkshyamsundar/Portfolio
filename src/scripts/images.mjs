import sharp from "sharp"

const sourceDir = "./assets/source"
const outputDir = "./public/posters"

async function main() {
  // Process hero-main.png
  await sharp(`${sourceDir}/hero-main.png`)
    .webp({ quality: 90, alpha: 100 })
    .toFile(`${outputDir}/hero-main.webp`)
  console.log("Created hero-main.webp")

  // Process hero-blueprint.png
  await sharp(`${sourceDir}/hero-blueprint.png`)
    .webp({ quality: 90, alpha: 100 })
    .toFile(`${outputDir}/hero-blueprint.webp`)
  console.log("Created hero-blueprint.webp")

  // Crop id-portrait from hero-main: left 440, top 90, width 760, height 900
  await sharp(`${sourceDir}/hero-main.png`)
    .extract({ left: 440, top: 90, width: 760, height: 900 })
    .webp({ quality: 90, alpha: 100 })
    .toFile(`${outputDir}/id-portrait.webp`)
  console.log("Created id-portrait.webp")
}

main().catch((err) => {
  console.error("Error:", err)
  process.exit(1)
})