// Produce AVIF + WebP sources for the hero image. PNG remains as fallback.
import sharp from 'sharp'
import fs from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')
const src = resolve(root, 'hero-phones-2.png')
const buf = await fs.readFile(src)

// Two widths for responsive srcset.
const WIDTHS = [720, 1240]

for (const w of WIDTHS) {
  const base = `hero-phones-2-${w}`
  await sharp(buf).resize({ width: w, withoutEnlargement: true }).avif({ quality: 50, effort: 6 }).toFile(resolve(root, `${base}.avif`))
  await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: 75, effort: 6 }).toFile(resolve(root, `${base}.webp`))
  const avifBytes = (await fs.stat(resolve(root, `${base}.avif`))).size
  const webpBytes = (await fs.stat(resolve(root, `${base}.webp`))).size
  console.log(`${base}: avif ${(avifBytes/1024).toFixed(0)}KB, webp ${(webpBytes/1024).toFixed(0)}KB`)
}
