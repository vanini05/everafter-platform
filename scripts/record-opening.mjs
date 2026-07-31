import { chromium } from 'playwright'
import fs from 'fs'

const OUT_DIR = '/tmp/everafter-record/raw'
fs.rmSync(OUT_DIR, { recursive: true, force: true })
fs.mkdirSync(OUT_DIR, { recursive: true })

const TARGET = process.env.RECORD_URL || 'http://127.0.0.1:4173/'

const browser = await chromium.launch({
  headless: true,
  args: ['--autoplay-policy=no-user-gesture-required'],
})

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  recordVideo: {
    dir: OUT_DIR,
    size: { width: 1440, height: 900 },
  },
  colorScheme: 'dark',
  reducedMotion: 'no-preference',
})

const page = await context.newPage()

await page.goto(TARGET, { waitUntil: 'networkidle' })
await page.evaluate(async () => {
  if (document.fonts?.ready) await document.fonts.ready
})
// Clean timeline restart after fonts are ready
await page.reload({ waitUntil: 'domcontentloaded' })
// Capture full Sprint 1 prologue (~21s) with a short buffer
await page.waitForTimeout(21000)

await context.close()
await browser.close()

const files = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith('.webm'))
if (!files.length) {
  console.error('No WebM recording produced')
  process.exit(1)
}
const raw = `${OUT_DIR}/${files[0]}`
console.log(`RAW:${raw}`)
console.log(`SIZE:${fs.statSync(raw).size}`)
