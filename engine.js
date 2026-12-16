const language =
  typeof location !== 'undefined' && new URLSearchParams(location.search).get('lang') === 'fr'
    ? 'fr'
    : 'en'
const french = language === 'fr'
const locale = french ? 'fr-FR' : 'en-GB'
const levels = ['A1', 'A2', 'B1', 'B2']
const shuffle = (a) => {
  a = [...a]
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
const normal = (t) =>
  t
    .normalize('NFC')
    .toLowerCase()
    .replaceAll('œ', 'oe')
    .replaceAll('«', '')
    .replaceAll('»', '')
    .replaceAll('’', "'")
    .replace(/[.,!?:"“”]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
function makeLesson(raw, n) {
  const [[level, title, topic, note], one, two, order, ...tail] = raw
    .trim()
    .split('\n')
    .map((l) => l.trim().split('|'))
  const vocab = tail.slice(0, 3),
    [talk, audio, read] = tail.slice(3)
  const id = level + '-' + ((n % 8) + 1),
    qs = []
  function add(kind, prompt, answer, why, choices, more = {}) {
    const q = { id: id + '-' + qs.length, lesson: id, kind, prompt, answer, why, choices, ...more }
    qs.push(q)
  }
  function choice(kind, [p, v, w], more) {
    const opts = v.split('/')
    add(kind, p, opts[0], w, opts, more)
  }
  function word(i, write = false) {
    const [key, p] = vocab[i]
    add(
      'Vocabulary',
      p,
      key,
      p.replace('___', key),
      write ? null : vocab.map((a) => a[0]),
      write ? { hint: key[0] + ' · ' + key.length + ' letters' } : {},
    )
  }
  choice('Grammar', one)
  word(0)
  choice('Conversation', talk, { lead: 'Choose a helpful reply.' })
  add('Grammar', two[0], two[1].split('/')[0], two[2], null, {
    hint: shuffle(two[1].split('/')).join('  ·  '),
  })
  choice('Listening', audio.slice(1), { sound: audio[0] })
  word(1)
  add('Word order', 'Build the sentence.', order[0], order[1], null, {
    words: order[0].replace(/\s+([?!:;])/g, '$1').split(/\s+/),
  })
  word(2, true)
  choice('Reading', read.slice(1), { passage: read[0] })
  add(
    'Dictation',
    'Type the sentence you hear.',
    one[0].replace('___', qs[0].answer),
    'Listen for the form you practised at the start.',
    null,
    { sound: one[0].replace('___', qs[0].answer) },
  )
  return { id, level, title, topic, note, qs, num: (n % 8) + 1 }
}
const lessons = (french ? FRENCH : COURSE).trim().split('#').slice(1).map(makeLesson)
const bank = Object.fromEntries(lessons.flatMap((l) => l.qs.map((q) => [q.id, q])))
const lesson = (id) => lessons.find((l) => l.id === id)
const today = (d = new Date()) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
function fresh() {
  return {
    level: 'A1',
    daily: {},
    missed: [],
    scores: {},
    tries: {},
    resume: null,
    placement: null,
  }
}
function record(s, q, correct) {
  s.daily[today()] = (s.daily[today()] || 0) + 1
  const stat = (s.tries[q.kind] ??= { right: 0, total: 0 })
  stat.total++
  if (correct) stat.right++
  s.missed = s.missed.filter((id) => id !== q.id)
  if (!correct) s.missed.push(q.id)
}
function recommendation(answers) {
  let chosen = 0
  for (let k = 0; k < levels.length; k++) {
    if (answers.slice(3 * k, 3 * k + 3).filter(Boolean).length < 2) break
    chosen = Math.min(3, k + 1)
  }
  return levels[chosen]
}
