import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceRoot = path.join(projectRoot, 'src')
const allowedFiles = new Set(['styles/theme.css'])
const extensions = new Set(['.css', '.scss', '.jsx', '.tsx', '.html'])
const forbidden = [
  ['hex literal', /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{4}|[\da-f]{3})\b/ig],
  ['rgb/hsl literal', /\b(?:rgba?|hsla?)\s*\(/ig],
  ['fixed-color Tailwind utility', /\b(?:text|bg|border|from|to|via)-(?:white|black|gray|slate|zinc|neutral|stone|red|orange|amber|yellow|green|emerald|teal|cyan|blue|indigo|violet|purple|pink|rose)(?:-\d{2,3})?\b/ig],
  ['named white/black style color', /\b(?:color|background(?:-color|Color)?|fill|stroke|stop-color|stopColor|border-color|borderColor)\s*[:=]\s*["']?\s*(?:white|black)\b/ig],
]

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) return walk(absolute)
    return extensions.has(path.extname(entry.name).toLowerCase()) ? [absolute] : []
  })
}

const violations = []
for (const absolute of walk(sourceRoot)) {
  const relative = path.relative(sourceRoot, absolute).replaceAll(path.sep, '/')
  if (allowedFiles.has(relative)) continue
  const contents = fs.readFileSync(absolute, 'utf8')
  for (const [rule, pattern] of forbidden) {
    pattern.lastIndex = 0
    for (const match of contents.matchAll(pattern)) {
      const line = contents.slice(0, match.index).split('\n').length
      violations.push(`${path.relative(projectRoot, absolute).replaceAll(path.sep, '/')}:${line} ${rule}: ${match[0]}`)
    }
  }
}

if (violations.length) {
  console.error(`Theme color guard failed with ${violations.length} raw color reference(s):`)
  console.error(violations.join('\n'))
  process.exitCode = 1
} else {
  console.log('Theme color guard passed. Raw palette literals are limited to src/styles/theme.css.')
}
