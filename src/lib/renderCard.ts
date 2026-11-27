import { featured } from '../data/people'

/** Draws the 1080×1080 share card (frame 09) onto a canvas and downloads it as PNG. */
export async function downloadCard(p = featured) {
  await document.fonts.ready
  const S = 1080
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#12172e'
  ctx.fillRect(0, 0, S, S)
  ctx.fillStyle = '#172554'
  circle(ctx, 100, 100, 200)
  circle(ctx, 950, 930, 150)

  // Portrait in a circle.
  const img = await load(`/images/${p.image}-2x.webp`)
  ctx.save()
  ctx.beginPath()
  ctx.arc(S / 2, 240, 100, 0, Math.PI * 2)
  ctx.clip()
  ctx.drawImage(img, S / 2 - 100, 140, 200, 200 * (img.height / img.width))
  ctx.restore()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff'
  ctx.font = '42px "DM Serif Display"'
  ctx.fillText(p.name, S / 2, 425)
  ctx.fillStyle = '#b2b8cc'
  ctx.font = '20px "Inter Variable"'
  ctx.fillText(p.university, S / 2 + 18, 470)
  ctx.fillStyle = '#3d5cfc'
  roundRect(ctx, S / 2 - 160, 448, 26, 26, 5)
  roundRect(ctx, S / 2 - 84, 500, 168, 40, 20)
  ctx.fillStyle = '#fff'
  ctx.font = '600 16px "Inter Variable"'
  ctx.fillText(`Class of ${p.year}`, S / 2, 526)
  ctx.fillStyle = '#3d5cfc'
  ctx.fillRect(S / 2 - 200, 570, 400, 2)
  ctx.fillStyle = '#c7cbe0'
  ctx.font = '24px "Inter Variable"'
  wrap(ctx, `"${p.quote}"`, S / 2, 625, 560, 36, 3)
  ctx.fillStyle = 'rgba(0,0,0,0.25)'
  ctx.fillRect(0, S - 80, S, 80)
  ctx.fillStyle = '#fff'
  ctx.font = '600 18px "Inter Variable"'
  ctx.fillText('ClassBook  ·  classbook.ng', S / 2, S - 33)

  const a = document.createElement('a')
  a.download = `${p.slug}-classbook.png`
  a.href = c.toDataURL('image/png')
  a.click()
}

const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src })
const circle = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill() }
const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill() }
function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number, lines: number) {
  const words = text.split(' ')
  let line = '', n = 0
  for (const w of words) {
    if (ctx.measureText(line + w).width > max && line) {
      if (++n === lines) return ctx.fillText(line.trim() + '…', x, y)
      ctx.fillText(line.trim(), x, y)
      line = ''
      y += lh
    }
    line += w + ' '
  }
  ctx.fillText(line.trim(), x, y)
}
