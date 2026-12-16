const app = document.querySelector('#app'),
  key = french ? 'wayword.learn.fr.v1' : 'wayword.learn.v1'
document.title = french ? 'Wayword · French' : 'Wayword · English'
function langTabs() {
  return (
    '<div class="langs" aria-label="Course language">' +
    [
      ['en', 'English'],
      ['fr', 'Français'],
    ]
      .map(([code, title]) =>
        btn(
          'lang:' + code,
          title,
          language === code ? 'chosenLang' : '',
          'lang="' + code + '" aria-pressed="' + (code === language) + '"',
        ),
      )
      .join('') +
    '</div>'
  )
}
function accents() {
  return (
    '<div class="accents">' +
    Array.from('àâçéèêëîïôœùûü’')
      .map((x) => btn('accent:' + x, x, 'letter'))
      .join('') +
    '</div>'
  )
}
let data = fresh(),
  page = 'Course',
  session,
  storageOK = true,
  options = [],
  picked = [],
  feedback = false
try {
  Object.assign(data, JSON.parse(localStorage.getItem(key)) || {})
} catch {
  storageOK = false
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    storageOK = false
  }
}
const $ = (s) => document.querySelector(s)
const btn = (a, t, cl = '', attrs = '') =>
  `<button class="${cl}" data-action="${a}" ${attrs}>${t}</button>`
const bar = (n, max) => `<div class="bar"><i style="width:${(100 * n) / max}%"></i></div>`
const esc = (t) =>
  String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const desc = ['Beginner', 'Elementary', 'Intermediate', 'Upper intermediate']
function levelTabs() {
  return (
    '<div class="tabs">' +
    levels
      .map((a, i) =>
        btn(
          'level:' + a,
          a + ' <span>' + desc[i] + '</span>',
          data.level === a ? 'active' : '',
          'aria-pressed="' + (data.level === a) + '"',
        ),
      )
      .join('') +
    '</div>'
  )
}
function header() {
  const todayCount = data.daily[today()] || 0
  $('header').innerHTML =
    `<div class="nav">${btn('Course', '<svg width="35" height="35" viewBox="0 0 40 40"><path fill="#275bda" d="M1 6L18 10V36L1 30ZM39 6L22 10V36L39 30Z"/><path fill="#ff7948" d="M13 2L29 0L21 23Z"/></svg>Wayword', 'logo')}<nav>${['Course', 'Review', 'Progress'].map((n, i) => btn(n, icon(['BookOpen', 'ListRestart', 'ChartNoAxesColumn'][i], 18) + n + (i === 1 && data.missed.length ? ' (' + data.missed.length + ')' : ''), page === n ? 'current' : '')).join('')}</nav>${langTabs()}<div class="daily">${icon('Flame', 21)} ${todayCount} <span>today</span></div></div>`
  $('footer').textContent = storageOK
    ? 'Wayword   /   ' + (french ? 'French' : 'English') + ' practice   ·   Saved on this device'
    : 'Browser storage unavailable. Progress will last for this session.'
}
function show(where = 'Course') {
  page = where
  session = null
  feedback = false
  stop()
  header()
  window.scrollTo(0, 0)
  const group = lessons.filter((l) => l.level === data.level),
    ix = levels.indexOf(data.level)
  const current =
    lesson(data.resume?.id)?.level === data.level
      ? lesson(data.resume.id)
      : group.find((l) => !(l.id in data.scores)) || group[0]
  const count = group.filter((l) => l.id in data.scores).length
  const n = data.daily[today()] || 0
  const list = (l, i) =>
    `<button class="row" data-action="lesson:${l.id}"><span class="tile t${i % 4}">${icon(['Speech', 'NotebookPen', 'Sun', 'Coffee', 'Map', 'CloudRain', 'Music2', 'Compass'][i])}</span><span class="col"><b>${l.title}</b><small>${l.topic}</small></span>${data.resume?.id === l.id ? '<em>Resume</em>' : l.id in data.scores ? '<em class="ok">' + icon('CircleCheck', 17) + data.scores[l.id] + '/10</em>' : '<small class="meta">10 tasks</small>'}${icon('ChevronRight', 18)}</button>`
  if (page === 'Course') {
    const preview = data.resume?.id === current.id
    app.innerHTML = `<div class="flex intro"><h1>${french ? 'French' : 'English'} course</h1>${btn('test', icon('Compass', 17) + 'Find my level', 'ghost')}</div>${levelTabs()}
 <section class="hero h${ix}">${french ? parisCard(ix) : postcard(ix)}<div class="heroCopy"><span class="eyebrow">${icon('MapPin', 16)} ${current.level} &nbsp; / &nbsp; LESSON 0${current.num}</span><h2>${current.title}</h2><p>${current.topic} &nbsp; · &nbsp; 10 tasks</p>${btn('lesson:' + current.id, (preview ? 'Resume lesson' : count === 8 ? 'Practise again' : 'Start lesson') + icon('ArrowRight'), 'primary')}</div></section>
 <div class="columns"><div><div class="flex sectionhead"><h3>Lessons</h3><span>${count} of 8 complete</span></div>
 <div class="panel rows">${group.map(list).join('')}</div></div>
 <aside><div class="panel pad"><h3>Daily goal</h3><div class="goal"><div class="ring" style="--pct:${Math.min(n, 10) * 10}%"><b>${n}</b></div><div><b>${n >= 10 ? 'Goal reached!' : '10 tasks a day'}</b><small>${n >= 10 ? 'Great work today.' : 10 - n + ' to go today'}</small></div></div></div>
 <div class="panel pad yellow">${icon('BookMarked', 28)}<h3>Review notebook</h3><p>${data.missed.length ? data.missed.length + ' answers to revisit.' : 'Missed answers will appear here for another try.'}</p>${btn('Review', 'Open review ' + icon('ArrowRight', 17), 'link')}</div></aside></div>`
  } else if (page === 'Review') {
    app.innerHTML = `<h1>Review notebook</h1><p>Get a question right to clear it from your notebook.</p>${data.missed.length ? btn('replay', 'Review ' + data.missed.length + ' tasks ' + icon('RefreshCw', 17), 'primary') : '<div class="panel pad">' + icon('CircleCheck', 30) + '<h3>All caught up</h3>' + btn('Course', 'Back to lessons', 'primary') + '</div>'}
  <div class="review">${data.missed
    .map((id) => {
      const q = bank[id]
      return `<details class="panel pad"><summary><small>${q.kind} · ${lesson(q.lesson).title}</small>${q.prompt}</summary><p><b>${q.answer}</b></p>${q.why}</details>`
    })
    .join('')}</div>`
  } else {
    app.innerHTML = `<h1>My progress</h1><div class="stats">${levels
      .map((l) => {
        let done = lessons.filter((x) => x.level === l && x.id in data.scores)
        return `<div class="panel pad"><b>${l} · ${done.length}/8 lessons</b>${bar(done.length, 8)}<small>Best scores · ${done.reduce((a, x) => a + data.scores[x.id], 0)}/80</small></div>`
      })
      .join('')}</div><div class="panel pad"><h3>Accuracy by skill</h3>
  ${
    Object.entries(data.tries)
      .map(
        ([skill, v]) =>
          `<div class="flex"><b>${skill}</b> ${v.right} of ${v.total} correct</div>${bar(v.right, v.total)}`,
      )
      .join('') || '<p>Answer a question to see your progress.</p>'
  }
  <p>${Object.keys(data.daily).length} study days · ${Object.values(data.daily).reduce((a, b) => a + b, 0)} answers</p></div>
  <div class="flex">${btn('test', icon('Compass') + (data.placement ? 'Level check · ' + data.placement : 'Check my level'), 'ghost')}${btn('clear', icon('Trash2', 16) + 'Reset progress', 'link')}</div>`
  }
}
function begin(type, id) {
  stop()
  feedback = false
  let tasks = [],
    title
  if (type === 'lesson') {
    const l = lesson(id)
    title = l.title
    if (data.resume?.id === id) {
      session = data.resume
      render()
      return
    }
    if (
      data.resume &&
      !confirm(
        'Start a different lesson? Your current place will be lost. Completed scores will stay.',
      )
    )
      return
    tasks = l.qs
  } else if (type === 'test') {
    title = 'Quick level check'
    tasks = levels.flatMap((level) => [
      bank[level + '-2-0'],
      bank[level + '-5-5'],
      bank[level + '-8-8'],
    ])
  } else {
    title = 'Review'
    tasks = data.missed.map((id) => bank[id])
  }
  if (!tasks.length) return show()
  session = { type, id, title, items: tasks.map((q) => q.id), results: [] }
  if (type === 'lesson') {
    data.resume = session
    save()
  }
  render()
}
function stop() {
  if (window.speechSynthesis) speechSynthesis.cancel()
}
function speak(rate) {
  const q = currentQuestion()
  if (!window.speechSynthesis) {
    $('#script').open = true
    return
  }
  stop()
  let utterance = new SpeechSynthesisUtterance(q.sound)
  const voices = speechSynthesis
    .getVoices()
    .filter((v) => v.localService && v.lang.startsWith(language))
  utterance.voice = voices.find((v) => v.lang === locale) || voices[0] || null
  utterance.lang = utterance.voice?.lang || locale
  utterance.rate = rate
  utterance.onerror = (e) => {
    if (!['interrupted', 'canceled'].includes(e.error) && $('#script')) $('#script').open = true
  }
  speechSynthesis.speak(utterance)
}
const currentQuestion = () => bank[session.items[session.results.length]]
function render() {
  stop()
  window.scrollTo(0, 0)
  feedback = false
  picked = []
  const s = session,
    q = currentQuestion(),
    n = s.results.length
  if (!q) return finish()
  const l = lesson(q.lesson)
  header()
  options = shuffle(q.choices || q.words || [])
  if (q.words && options.join(' ') === q.answer) options.reverse()
  const form = q.choices
    ? '<div class="choices">' +
      options
        .map((ch, i) => btn('answer:' + i, '<span>' + (i + 1) + '</span>' + ch, 'option'))
        .join('') +
      '</div>'
    : q.words
      ? '<div id="order"></div>'
      : '<form><input autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="Type your answer…" aria-label="Your answer" maxlength="200"></form>'
  const test = s.type === 'test'
  app.innerHTML = `<div class="exercise"><div class="flex topline">${btn('exit', icon('X'), 'close', 'aria-label="Leave session"')}<b>${s.title}</b><span>${n + 1}/${s.items.length}</span></div>${bar(n, s.items.length)}
 ${test && n === 0 ? '<p>12 questions to suggest a starting point. This is a practice guide, not a certificate.</p>' : ''}
 <section class="panel q"><div class="eyebrow">${icon({ Listening: 'Headphones', Dictation: 'Headphones', Grammar: 'BookOpen', Vocabulary: 'PenLine', Conversation: 'Speech', Reading: 'Library', 'Word order': 'Puzzle' }[q.kind])} ${q.kind} ${test ? '' : ' · ' + l.level}</div>
 ${q.passage ? '<blockquote lang="' + language + '">' + q.passage + '</blockquote>' : ''}
 ${q.sound ? `<div class="audio">${btn('speak', icon('Volume2') + 'Play audio', 'ghost')}${btn('slow', '0.75×', 'ghost')}</div><details id="script"><summary>Show transcript</summary>${q.sound}</details>` : ''}
 ${q.lead ? '<p>' + q.lead + '</p>' : ''}<h2>${q.prompt.replace('___', '<span class="gap">____</span>')}</h2>${form}${french && !q.choices && !q.words ? accents() : ''}
 ${!test && !q.sound && !q.passage ? `<details><summary>${q.hint ? 'Hint' : 'Study note'}</summary>${q.hint || l.note}</details>` : ''}
 <div id="feedback" aria-live="polite"></div><div class="flex end" id="bottom">${btn('skip', 'I’m not sure', 'link')}${!q.choices ? btn('submit', 'Check answer', 'primary', 'disabled') : ''}</div>
 </section></div>`
  if (q.words) drawOrder()
  if ($('input')) {
    $('input').lang = language
    $('input').oninput = () => {
      $('[data-action=submit]').disabled = !$('input').value.trim()
    }
    $('form').onsubmit = (e) => {
      e.preventDefault()
      if (!feedback && $('input').value.trim()) answer($('input').value)
    }
  }
}
function drawOrder() {
  $('#order').innerHTML =
    '<div class="assembled">' +
    (picked.length
      ? picked.map((i) => btn('word:' + i, options[i], 'word chosen')).join('')
      : '<small>Select words in order</small>') +
    '</div><div class="pool">' +
    options
      .map((w, i) => btn('word:' + i, w, 'word', picked.includes(i) ? 'disabled' : ''))
      .join('') +
    '</div>'
  $('[data-action=submit]').disabled = picked.length !== options.length
}
function answer(value) {
  if (feedback) return
  const q = currentQuestion(),
    right = normal(value) === normal(q.answer)
  const s = session
  feedback = true
  s.results.push(right)
  if (s.type !== 'test') record(data, q, right)
  if (s.type === 'lesson' && s.results.length === s.items.length) {
    data.scores[s.id] = Math.max(s.results.filter(Boolean).length, data.scores[s.id] || 0)
    data.resume = null
  }
  save()
  header()
  document.querySelectorAll('.option,.word,input,.audio button,.letter').forEach((el) => {
    el.disabled = true
    if (el.classList.contains('option')) {
      let txt = options[+el.dataset.action.split(':')[1]]
      if (txt === q.answer) el.classList.add('good')
      else if (txt === value) el.classList.add('bad')
    }
  })
  $('#feedback').innerHTML =
    `<div class="notice ${right ? 'good' : 'bad'}"><b>${right ? 'That’s right!' : 'Answer · ' + esc(q.answer)}</b><div>${esc(q.why)}</div></div>`
  $('#bottom').innerHTML =
    '<span></span>' +
    btn(
      'next',
      (s.results.length === s.items.length ? 'See results' : 'Continue') + icon('ArrowRight'),
      'primary',
    )
  $('[data-action=next]').focus({ preventScroll: true })
  $('#bottom').scrollIntoView({ block: 'nearest' })
}
function finish() {
  const s = session,
    l = lesson(s.id),
    score = s.results.filter(Boolean).length
  const next = lessons[lessons.indexOf(l) + 1]
  if (s.type === 'test') {
    data.placement = recommendation(s.results)
    save()
  }
  app.innerHTML = `<div class="panel finish"><div class="medal">${icon('Trophy', 40)}</div><h1>${s.type === 'test' ? 'Try ' + data.placement : s.type === 'review' ? 'Review complete' : 'Lesson complete'}</h1><h3>${score} of ${s.items.length} correct</h3>
 ${
   s.type === 'test'
     ? '<p>This short check suggests a starting level. You can change it at any time.</p>' +
       btn('level:' + data.placement, 'Explore ' + data.placement, 'primary')
     : (data.missed.length ? btn('replay', 'Review mistakes', 'ghost') : '') +
       (l && next ? btn('move:' + next.id, 'Next · ' + next.title, 'primary') : '')
 }${btn('Course', 'Back to course', 'link')}</div>`
  session = null
  window.scrollTo(0, 0)
}
document.addEventListener('click', (e) => {
  const target = e.target.closest('button[data-action]')
  if (!target || target.disabled) return
  const [action, arg] = target.dataset.action.split(':')
  if (['Course', 'Review', 'Progress'].includes(action)) return show(action)
  switch (action) {
    case 'lang':
      if (arg !== language) {
        stop()
        location.search = '?lang=' + arg
      }
      break
    case 'accent': {
      const input = $('input')
      if (input && !input.disabled) {
        input.setRangeText(arg, input.selectionStart, input.selectionEnd, 'end')
        input.focus()
        input.dispatchEvent(new Event('input'))
      }
      break
    }
    case 'clear':
      if (
        confirm('Erase saved lessons, history and review items for this language on this device?')
      ) {
        data = fresh()
        save()
        show()
      }
      break
    case 'exit':
      show(session.type === 'review' ? 'Review' : 'Course')
      break
    case 'move':
      data.level = lesson(arg).level
      save()
      begin('lesson', arg)
      break
    case 'level':
      data.level = arg
      save()
      show()
      break
    case 'test':
    case 'lesson':
      begin(action, arg)
      break
    case 'replay':
      begin('review')
      break
    case 'answer':
      answer(options[+arg])
      break
    case 'skip':
      answer('')
      break
    case 'word':
      picked.includes(+arg) ? picked.splice(picked.indexOf(+arg), 1) : picked.push(+arg)
      drawOrder()
      break
    case 'submit':
      answer($('input')?.value ?? picked.map((i) => options[i]).join(' '))
      break
    case 'next':
      render()
      break
    case 'speak':
    case 'slow':
      speak(action === 'slow' ? 0.75 : 1)
      break
  }
})
document.addEventListener('keydown', (e) => {
  if (!session || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key === 'Escape') return show()
  if (feedback || e.target.matches('input')) return
  if (/^[123]$/.test(e.key)) $('[data-action="answer:' + (+e.key - 1) + '"]')?.click()
})
show()
