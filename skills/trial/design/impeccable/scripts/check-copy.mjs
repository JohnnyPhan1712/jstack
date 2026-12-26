import { readFileSync } from 'node:fs'

// Review hints only. Matching numbers do not prove that the surrounding claims are true.
const values = text => text.normalize('NFKC').match(/\p{Nd}+(?:[./:,–-]\p{Nd}+)*/gu) ?? []
try {
  const { brief, states } = JSON.parse(readFileSync(0, 'utf8'))
  if (typeof brief !== 'string' || !brief.trim() || !Array.isArray(states) ||
      !states.length || states.some(s => typeof s !== 'string' || !s.trim())) throw Error()
  const known = new Set(values(brief))
  const review = states.map((text, i) => ({
    state: i + 1,
    unmatched: [...new Set(values(text).filter(v => !known.has(v)))]
  })).filter(row => row.unmatched.length)
  console.log(JSON.stringify({ review }))
  if (review.length) process.exitCode = 1
} catch {
  console.error('Expected a nonempty brief and an array of visible text states on stdin.')
  process.exitCode = 2
}
