import sharp from 'sharp'
import fs from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')
const files = ['hero-phones-2.png', 'step-1.png', 'step-2.png', 'step-3.png', 'step-4.png']

for (const f of files) {
  const p = resolve(root, f)
  const buf = await fs.readFile(p)
  const img = sharp(buf)
  const meta = await img.metadata()
  // Hero: 1493×1356 → downscale to 1240 wide (still crisp at 620px display, 2x). Steps: 874×1799 → 700 wide.
  const targetW = f === 'hero-phones-2.png' ? 1240 : 700
  if (meta.width && meta.width <= targetW) continue
  const next = await sharp(buf)
    .resize({ width: targetW, withoutEnlargement: true })
    .png({ quality: 85, compressionLevel: 9 })
    .toBuffer()
  await fs.writeFile(p, next)
  console.log(`${f}: ${(buf.length / 1024).toFixed(0)}KB → ${(next.length / 1024).toFixed(0)}KB`)
}
