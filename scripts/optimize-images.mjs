// Converts design/source-images/* to AVIF + WebP at 1x and 2x of the largest box each image fills in the design.
// Usage: npm run images
import sharp from 'sharp'
import { readdir, mkdir, stat } from 'node:fs/promises'
import { join, parse } from 'node:path'

const SRC = 'design/source-images'
const OUT = 'public/images'

// [width, height] of the largest slot the image occupies in the Figma frames (CSS px).
const BOX = {
  'spotlight-adebayo': [604, 428],
  'spotlight-member-a': [290, 192],
  'spotlight-member-b': [290, 192],
  'library-hall': [273, 192],
  'grad-adebisi': [283, 353], 'grad-chidi': [283, 353], 'grad-fatima': [283, 353],
  'grad-emeka': [283, 353], 'grad-ifeoma': [283, 353], 'grad-samuel': [283, 353],
  'unilag-crest': [368, 368],
  'unilag-lockup': [736, 296],
  'chinedu-portrait': [467, 583],
  'share-card-preview': [400, 225],
  'avatar-chinedu-illustrated': [96, 96],
  'classmate-elena': [40, 40], 'classmate-marcus': [40, 40], 'classmate-sarah': [40, 40],
  'avatar-header': [40, 40], 'nudge-sarah': [48, 48], 'nudge-david': [48, 48], 'avatar-julian': [32, 32],
  'nudge-julian-carter': [128, 171], 'nudge-elena-rossi': [128, 171], 'nudge-marcus-thorne': [116, 116],
  'reply-avatar': [20, 20],
  'archive-classmate-1': [166, 222], 'archive-classmate-2': [166, 222], 'archive-classmate-3': [166, 222],
  'archive-classmate-4': [166, 222], 'archive-classmate-5': [166, 222],
  'paper-texture': [253, 592],
}

await mkdir(OUT, { recursive: true })
let before = 0, after = 0
for (const file of await readdir(SRC)) {
  const { name } = parse(file)
  const box = BOX[name]
  if (!box) { console.warn(`skip ${file}: no BOX entry`); continue }
  const input = join(SRC, file)
  before += (await stat(input)).size
  const meta = await sharp(input).metadata()
  const aspect = meta.width / meta.height
  // Width that makes the image cover the box under object-fit: cover.
  const cover = Math.ceil(Math.max(box[0], box[1] * aspect))
  for (const [suffix, scale] of [['1x', 1], ['2x', 2]]) {
    const width = Math.min(meta.width, cover * scale)
    const img = sharp(input).resize({ width, withoutEnlargement: true })
    await img.clone().avif({ quality: 55, effort: 6 }).toFile(join(OUT, `${name}-${suffix}.avif`))
    await img.clone().webp({ quality: 78, effort: 6 }).toFile(join(OUT, `${name}-${suffix}.webp`))
    after += (await stat(join(OUT, `${name}-${suffix}.avif`))).size
  }
}
const kb = (b) => `${(b / 1024).toFixed(0)} KB`
console.log(`source ${kb(before)} → AVIF (1x+2x) ${kb(after)}`)
