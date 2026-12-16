// Run with node test.cjs. No package install required.
const assert = require('node:assert/strict')
const fs = require('node:fs'),
  vm = require('node:vm'),
  path = require('node:path')
const source = ['course.js', 'french.js', 'engine.js']
  .map((name) => fs.readFileSync(path.join(__dirname, name), 'utf8'))
  .join('\n')
for (const lang of ['en', 'fr']) {
  const { levels, lessons, bank, normal, fresh, record, recommendation } = vm.runInNewContext(
    source + '\n;({levels,lessons,bank,normal,fresh,record,recommendation})',
    { URLSearchParams, location: { search: '?lang=' + lang } },
  )
  assert.equal(Object.keys(bank).length, 320)
  for (const l of levels) assert.equal(lessons.filter((u) => u.level === l).length, 8)
  for (const u of lessons) {
    assert.equal(u.qs.length, 10)
    for (const q of u.qs) {
      assert.ok(q.prompt && q.answer && q.why)
      if (q.choices) {
        assert.equal(new Set(q.choices).size, 3, q.id)
        assert.ok(q.choices.includes(q.answer))
      }
      if (q.words) assert.equal(normal(q.words.join(' ')), normal(q.answer))
      assert.ok(q.id in bank)
    }
  }
  const s = fresh(),
    q = lessons[0].qs[0]
  record(s, q, false)
  record(s, q, false)
  assert.equal(s.missed.length, 1)
  record(s, q, true)
  assert.equal(s.missed.length, 0)
  assert.equal(s.tries.Grammar.total, 3)
  assert.equal(normal('I’m HERE!'), "i'm here")
  for (let i = 0; i < 4; i++)
    assert.equal(recommendation(Array.from({ length: 12 }, (_, k) => k < i * 3)), levels[i])
  console.log(lang, '32 lessons and 320 tasks validated. Scoring, placement and review passed.')
}
