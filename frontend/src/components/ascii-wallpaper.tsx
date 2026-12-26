import { cn } from 'cn'
import { useEffect, useRef } from 'react'

// A still, grey, dithered ASCII landscape behind the app: a globe rising
// between hills, speech-bubble clouds, stars and a little antenna face
// listening for messages. Drawn on a canvas (again only on resize or theme
// change) so it can fill any viewport cheaply.

const FONT_SIZE = 10
const LINE_HEIGHT = 10
const FONT = `${FONT_SIZE}px "Geist Mono Variable", ui-monospace, monospace`
const RAMP = ' .:+*#%@'
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

interface Glyph {
  ch: string
  alpha: number
}

interface Cloud {
  x: number
  y: number
  w: number
  h: number
  tail: 1 | -1
}

function hash(x: number, y: number) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function dither(value: number, col: number, row: number) {
  const threshold = BAYER[(row & 3) * 4 + (col & 3)] / 16 - 0.5
  const level = Math.round(value * (RAMP.length - 1) + threshold)
  return RAMP[Math.max(0, Math.min(RAMP.length - 1, level))]
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  cellWidth: number,
  color: string,
) {
  const aspect = cellWidth / LINE_HEIGHT
  const horizon = rows * 0.2
  const grid: (Glyph | null)[] = new Array(cols * rows).fill(null)

  const put = (col: number, row: number, glyph: Glyph) => {
    if (col >= 0 && col < cols && row >= 0 && row < rows) {
      grid[row * cols + col] = glyph
    }
  }

  // Stars.
  for (let row = 0; row < horizon; row++) {
    for (let col = 0; col < cols; col++) {
      const h = hash(col, row)

      if (h < 0.0025) {
        put(col, row, { ch: '+', alpha: 0.6 })
      } else if (h < 0.012) {
        put(col, row, { ch: '.', alpha: 0.35 })
      }
    }
  }

  // The globe.
  const cx = cols / 2
  const cy = horizon - rows * 0.01
  const radius = rows * 0.15
  const spin = 0.6

  for (let row = 0; row < rows; row++) {
    const dy = (row + 0.5 - cy) / radius

    if (Math.abs(dy) > 1) continue

    for (let col = 0; col < cols; col++) {
      const dx = ((col + 0.5 - cx) * aspect) / radius
      const d2 = dx * dx + dy * dy

      if (d2 > 1) continue

      const dz = Math.sqrt(1 - d2)
      const light = Math.max(0, -0.45 * dx - 0.55 * dy + 0.7 * dz)
      const lon = Math.atan2(dx, dz) + spin
      const lat = Math.asin(-dy)
      const land =
        Math.sin(lon * 2 + 1.3) * Math.cos(lat * 3) +
          0.6 * Math.sin(lon * 5 + lat * 4 + 2) +
          0.4 * Math.cos(lon * 3 - lat * 7) >
        0.35
      const meridian = Math.abs(Math.sin(lon * 6)) < 0.1
      const parallel = Math.abs(Math.sin(lat * 6)) < 0.09

      let value = land ? 0.45 + 0.55 * light : 0.12 + 0.3 * light
      if (meridian || parallel) value += 0.18

      put(col, row, { ch: dither(value, col, row), alpha: 0.95 })
    }
  }

  // Speech-bubble clouds.
  const clouds: Cloud[] = [
    { x: 0.16, y: 0.04, w: 40, h: 9, tail: 1 },
    { x: 0.84, y: 0.03, w: 32, h: 7, tail: -1 },
  ]

  for (const cloud of clouds) {
    const left = Math.round(cols * cloud.x - cloud.w / 2)
    const top = Math.round(rows * cloud.y)

    // A puffy outline: overlapping circles over a flat base.
    const puffs = [
      [0.24, 0.62, 0.36],
      [0.45, 0.42, 0.56],
      [0.67, 0.5, 0.46],
      [0.85, 0.68, 0.3],
    ].map(([x, y, r]) => ({ x: x * cloud.w, y: y * cloud.h, r: r * cloud.h }))
    const inside = (col: number, row: number) =>
      row >= 0 &&
      row < cloud.h * 0.92 &&
      ((row > cloud.h * 0.6 && col > cloud.w * 0.15 && col < cloud.w * 0.9) ||
        puffs.some(
          (puff) =>
            ((col + 0.5 - puff.x) * aspect) ** 2 + (row + 0.5 - puff.y) ** 2 <=
            puff.r ** 2,
        ))

    for (let row = 0; row < cloud.h; row++) {
      for (let col = 0; col < cloud.w; col++) {
        if (!inside(col, row)) continue

        const edge =
          !inside(col, row - 1) ||
          !inside(col - 1, row) ||
          !inside(col + 1, row)
        const value = 0.25 + 0.45 * (1 - row / cloud.h) + (edge ? 0.3 : 0)

        put(left + col, top + row, {
          ch: dither(value, left + col, top + row),
          alpha: 0.8,
        })
      }
    }

    // Tail pointing down and away, like a bubble's.
    const tailCol =
      cloud.tail === 1
        ? left + Math.round(cloud.w * 0.7)
        : left + Math.round(cloud.w * 0.3)

    for (let step = 0; step < 3; step++) {
      put(
        tailCol + step * cloud.tail,
        top + Math.floor(cloud.h * 0.92) + step,
        { ch: step === 2 ? '.' : '#', alpha: 0.8 },
      )
    }
  }

  // Three ridges of hills, back to front, lower in the middle so the globe
  // shows through the valley. Each hides whatever is behind it.
  const ridges = [0, 1, 2].map((layer) =>
    Array.from({ length: cols }, (_, col) => {
      const x = col * cellWidth
      const edge = Math.abs(col / cols - 0.5) * 2
      const wave =
        (0.5 + 0.5 * Math.sin(x * (0.004 + layer * 0.0013) + layer * 2.1)) *
        (0.6 + 0.4 * Math.sin(x * (0.011 - layer * 0.002) + layer * 4.3))

      return (
        horizon +
        layer * rows * 0.07 -
        rows * (0.04 + layer * 0.015) * wave -
        rows * 0.1 * edge ** 2 * (1 - layer * 0.25) +
        rows * 0.07 * (1 - edge) ** 3 * (1 - layer * 0.3)
      )
    }),
  )

  ridges.forEach((ridge, layer) => {
    for (let col = 0; col < cols; col++) {
      for (let row = Math.max(0, Math.ceil(ridge[col])); row < rows; row++) {
        const depth = row - ridge[col]
        const value =
          depth < 1
            ? 0.8
            : depth < 3
              ? 0.55
              : Math.max(0.06, 0.4 + layer * 0.05 - depth * 0.012)
        const fade = 1 - 0.55 * (row / rows)

        put(col, row, {
          ch: dither(value, col, row),
          alpha: (0.4 + layer * 0.25) * fade,
        })
      }
    }
  })

  // The antenna face sitting on the front hill, listening for messages.
  const front = ridges[2]
  const fx = Math.round(cols * 0.79)
  let ground = rows

  for (let col = fx - 2; col <= fx + 2; col++) {
    ground = Math.min(
      ground,
      Math.floor(front[Math.max(0, Math.min(cols - 1, col))] ?? rows),
    )
  }

  const faceRow = ground - 1
  const face = '(o_o)'

  for (let i = 0; i < face.length; i++) {
    put(fx - 2 + i, faceRow, { ch: face[i], alpha: 1 })
  }
  put(fx, faceRow - 1, { ch: '|', alpha: 1 })
  put(fx, faceRow - 2, { ch: 'o', alpha: 1 })

  for (let wave = 0; wave < 3; wave++) {
    put(fx + 2 + wave * 2, faceRow - 2, { ch: ')', alpha: 0.8 - wave * 0.2 })
  }

  // Paint.
  ctx.font = FONT
  ctx.textBaseline = 'top'
  ctx.fillStyle = color

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const glyph = grid[row * cols + col]

      if (!glyph || glyph.ch === ' ') continue

      ctx.globalAlpha = glyph.alpha
      ctx.fillText(glyph.ch, col * cellWidth, row * LINE_HEIGHT)
    }
  }

  ctx.globalAlpha = 1
}

interface IAsciiWallpaperProps {
  className?: string
}

export function AsciiWallpaper({ className }: IAsciiWallpaperProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const probeRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const probe = probeRef.current
    const ctx = canvas?.getContext('2d')

    if (!canvas || !probe || !ctx) return

    let cellWidth = 0

    const draw = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight

      if (!cellWidth || width === 0 || height === 0) return

      const dpr = window.devicePixelRatio || 1

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawScene(
        ctx,
        Math.ceil(width / cellWidth),
        Math.ceil(height / LINE_HEIGHT),
        cellWidth,
        // The grey depends on the theme, so read it at draw time.
        getComputedStyle(probe).color,
      )
    }

    const resizeObserver = new ResizeObserver(draw)
    const themeObserver = new MutationObserver(draw)

    resizeObserver.observe(canvas)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    document.fonts.load(FONT).finally(() => {
      ctx.font = FONT
      cellWidth = ctx.measureText('M').width
      draw()
    })

    return () => {
      resizeObserver.disconnect()
      themeObserver.disconnect()
    }
  }, [])

  return (
    <div aria-hidden className={cn('pointer-events-none', className)}>
      <canvas ref={canvasRef} className="size-full" />
      <span ref={probeRef} className="text-muted-foreground hidden" />
    </div>
  )
}
