// Reads the "Low Tier Wit & Wag" CSVs from the repo root and writes the
// answered, numeric questions to src/data/generated/ltww.json.
// Runs automatically before `npm run dev` and `npm run build`.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(here, '..', '..')
const outDir = join(here, '..', 'src', 'data', 'generated')

function parseCsv(text) {
  const rows = []
  let row = [], field = '', quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++ }
      else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') { row.push(field); field = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(field); rows.push(row); row = []; field = ''
    } else field += c
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  return rows
}

const files = readdirSync(repoRoot).filter(f => f.startsWith('Low Tier Wit & Wag') && f.endsWith('.csv'))
const seen = new Set()
const questions = []
let skipped = 0
for (const file of files.sort()) {
  const source = file.replace('Low Tier Wit & Wag-', '').replace('.csv', '')
  const rows = parseCsv(readFileSync(join(repoRoot, file), 'utf8').replace(/^﻿/, '')).slice(1)
  for (const [clue = '', question = '', answer = ''] of rows) {
    const q = question.trim()
    const a = answer.trim().replace(/,/g, '')
    if (!q || !a) continue
    if (!/^-?\d+(\.\d+)?$/.test(a)) { skipped++; continue }
    const key = q.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    questions.push({ id: `ltww-${questions.length + 1}`, clue: clue.trim(), question: q, answer: Number(a), source })
  }
}

mkdirSync(outDir, { recursive: true })
writeFileSync(join(outDir, 'ltww.json'), JSON.stringify(questions, null, 1) + '\n')
console.log(`build-content: ${questions.length} numeric questions from ${files.length} files (${skipped} non-numeric answers skipped)`)
