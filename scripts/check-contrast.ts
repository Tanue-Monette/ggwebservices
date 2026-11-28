/**
 * WCAG 2.2 contrast checker for design-system colour tokens.
 * Run: npm run check:contrast
 * Uses Node's built-in TypeScript strip-types (no extra dependency).
 */

import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const tokensPath = resolve(__dirname, '../src/design-system/tokens.css')

type Rgb = { r: number; g: number; b: number }

function parseHex(hex: string): Rgb {
  const clean = hex.replace('#', '').toLowerCase()
  if (clean.length !== 6) {
    throw new Error(`Unsupported hex colour: ${hex}`)
  }
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  }
}

function channelLuminance(c: number): number {
  const s = c / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

function relativeLuminance(rgb: Rgb): number {
  return (
    0.2126 * channelLuminance(rgb.r) +
    0.7152 * channelLuminance(rgb.g) +
    0.0722 * channelLuminance(rgb.b)
  )
}

/** WCAG 2.x contrast ratio (includes the +0.05 term). */
function contrastRatio(fg: Rgb, bg: Rgb): number {
  const l1 = relativeLuminance(fg)
  const l2 = relativeLuminance(bg)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

function parseColorTokens(css: string): Map<string, string> {
  const map = new Map<string, string>()
  const re = /--color-([a-z0-9-]+)\s*:\s*(#[0-9A-Fa-f]{6})\s*;/g
  for (const match of css.matchAll(re)) {
    map.set(match[1], match[2].toUpperCase())
  }
  return map
}

function resolveColour(
  tokens: Map<string, string>,
  nameOrHex: string,
): { label: string; hex: string; rgb: Rgb } {
  if (nameOrHex.startsWith('#')) {
    const hex = nameOrHex.toUpperCase()
    return { label: hex, hex, rgb: parseHex(hex) }
  }
  const hex = tokens.get(nameOrHex)
  if (!hex) {
    throw new Error(`Missing colour token: ${nameOrHex}`)
  }
  return { label: nameOrHex, hex, rgb: parseHex(hex) }
}

type Pair = {
  fg: string
  bg: string
  min: number
  kind: 'allowed' | 'forbidden'
}

/** §2.2 verified pairs — all AA normal text (4.5:1). No large-text-only pairs in the doc. */
const allowedPairs: Pair[] = [
  { fg: 'ink-900', bg: 'mist-50', min: 4.5, kind: 'allowed' },
  { fg: 'ink-600', bg: 'mist-50', min: 4.5, kind: 'allowed' },
  { fg: '#FFFFFF', bg: 'brand-700', min: 4.5, kind: 'allowed' },
  { fg: 'brand-700', bg: 'mist-50', min: 4.5, kind: 'allowed' },
  { fg: '#FFFFFF', bg: 'plum-700', min: 4.5, kind: 'allowed' },
  { fg: 'plum-700', bg: 'mist-50', min: 4.5, kind: 'allowed' },
  { fg: 'ink-900', bg: 'gold-600', min: 4.5, kind: 'allowed' },
]

/** Must remain below 4.5:1 so nobody "fixes" them by accident. */
const forbiddenPairs: Pair[] = [
  { fg: '#FFFFFF', bg: 'gold-600', min: 4.5, kind: 'forbidden' },
  { fg: 'gold-600', bg: 'mist-50', min: 4.5, kind: 'forbidden' },
]

function formatRatio(n: number): string {
  return `${n.toFixed(2)} : 1`
}

function main(): void {
  const css = readFileSync(tokensPath, 'utf8')
  const tokens = parseColorTokens(css)

  if (tokens.size === 0) {
    console.error('No --color-* tokens found in tokens.css')
    process.exit(1)
  }

  console.log(`Parsed ${tokens.size} colour tokens from tokens.css\n`)
  console.log(
    [
      'Kind'.padEnd(10),
      'Foreground'.padEnd(14),
      'Background'.padEnd(14),
      'Ratio'.padEnd(12),
      'Min'.padEnd(8),
      'Result',
    ].join(''),
  )
  console.log('-'.repeat(68))

  let failed = false

  for (const pair of [...allowedPairs, ...forbiddenPairs]) {
    const fg = resolveColour(tokens, pair.fg)
    const bg = resolveColour(tokens, pair.bg)
    const ratio = contrastRatio(fg.rgb, bg.rgb)
    const passesAa = ratio >= pair.min

    let result: string
    if (pair.kind === 'allowed') {
      if (passesAa) {
        result = 'PASS'
      } else {
        result = 'FAIL (too low)'
        failed = true
      }
    } else if (passesAa) {
      result = 'FAIL (should stay low)'
      failed = true
    } else {
      result = 'PASS (correctly fails AA)'
    }

    console.log(
      [
        pair.kind.padEnd(10),
        fg.label.padEnd(14),
        bg.label.padEnd(14),
        formatRatio(ratio).padEnd(12),
        String(pair.min).padEnd(8),
        result,
      ].join(''),
    )
  }

  console.log()
  if (failed) {
    console.error('Contrast check failed.')
    process.exit(1)
  }
  console.log('Contrast check passed.')
}

main()
