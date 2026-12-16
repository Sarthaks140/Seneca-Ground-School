'use strict'
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const E = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
const pad = (i) => String(i).padStart(2, '0')
const paths = {
  plane: 'M2 16l8-6V4q2-5 4 0v6l8 6v2l-8-3v5l2 2H8l2-2v-5l-8 3z',
  alert: 'M12 3L1.8 21h20.4zM12 9v5m0 3v.1',
  book: 'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-2.5 5.5L8 16l2.5-5.5Z',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  star: 'M5 4q0-1 1-1h12q1 0 1 1v17l-7-4-7 4Z',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  library: 'M3 4v16M8 4v16m5-16v16m3-15 5 14',
  quiz: 'M5 3h14q2 0 2 2v11q0 2-2 2H9l-6 4V5q0-2 2-2zM8 9h8m-8 4h5',
  lab: 'M8 3h8M10 3v6l-7 11q0 1 2 1h14q2 0 2-1L14 9V3m-7 11h10',
  check: 'M4 13l5 5L20 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5L5 19',
  down: 'M6 9l6 6 6-6',
  right: 'M9 5l7 7-7 7',
  next: 'M3 12h17m-7-7 7 7-7 7',
  back: 'M21 12H4m7-7-7 7 7 7',
  external: 'M14 4h6v6m0-6-10 10m0-9H5q-1 0-1 1v13q0 1 1 1h13q1 0 1-1v-5',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon: 'M21 14A9 9 0 0 1 10 3 9 9 0 1 0 21 14Z',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.1',
  expand: 'M4 9V4h5m6 0h5v5m0 6v5h-5M4 15v5h5',
  lists: 'M8 6h13M8 12h13M8 18h13M3 6h.3M3 12h.3M3 18h.3',
}
const ic = (name, size = 18) =>
  `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`
const act = (name, label, cls = '', attr = '') =>
  `<button class="${cls}" data-do="${name}" ${attr}>${label}</button>`
const ico = (action, name, label, cls = '') =>
  act(action, ic(name, 20), 'square ' + cls, `aria-label="${label}" title="${label}"`)
const link = (url, label, cls = '') =>
  `<a href="${E(url)}" class="${cls}" target="_blank" rel="noopener">${label} ${ic('external', 15)}</a>`
const go = (r, label, cls = '') => `<a class="${cls}" href="#${r}">${label}</a>`
const read = (k, f) => {
  try {
    return JSON.parse(localStorage.getItem('seneca-' + k)) ?? f
  } catch {
    return f
  }
}
let persistent = true
function save(k, v) {
  try {
    localStorage.setItem('seneca-' + k, JSON.stringify(v))
  } catch {
    persistent = false
  }
}
let done = read('lessons', []),
  saved = read('marks', []),
  dark = read('dark', false),
  large = read('large', false)
let toc = {},
  current = 0,
  area = 0,
  view = 'lesson',
  reading = '',
  page = 1,
  mode = read('reader', 'plate'),
  quiz = null
const bank = M.flatMap((m, i) =>
  m.questions.map(([q, a], j) => ({ q, a, i, j, case: j >= m.questions.length - 2 })),
)
const chapter = (k, n) => books[k].start.filter((s) => s <= n).length - 1
const label = (k, n) => {
  const b = books[k],
    j = chapter(k, n)
  if (j < 0) return 'Front matter'
  if (j >= b.count)
    return (
      k === 'p' ? ['Appendix A', 'Appendix B', 'Appendix C', 'Glossary', 'Index'] : ['Glossary', 'Index']
    )[j - b.count]
  if (b.first) return title(M[b.first + j])
  const idx = toc[k].findIndex((x) => x[1] === b.start[j] && x[0].startsWith('Chapter '))
  return toc[k][idx + 1]?.[0] || 'Chapter ' + (j + 1)
}
function bounds(k, n) {
  const b = books[k],
    j = chapter(k, n)
  return [b.start[j] || 1, (b.start[j + 1] || b.pages + 1) - 1]
}
function numbered(k, n) {
  const j = chapter(k, n)
  return j < 0 || j >= books[k].count ? 'PDF ' + n : j + 1 + '-' + (n - books[k].start[j] + 1)
}
function chapterItems(k, n) {
  const [min, max] = bounds(k, n)
  return toc[k].filter((x) => x[1] >= min && x[1] <= max && !/^Chapter \d+$/.test(x[0]))
}
function chrome() {
  const extra = [
    ['labs', 'Labs', 'lab'],
    ['exam/all', 'Oral exam', 'quiz'],
    ['library', 'Library', 'library'],
  ]
  $('#head').innerHTML =
    `${ico('menu', 'menu', 'Course menu', 'mobile')}<a href="#lesson/0" class="brand"><img src="mark.svg" alt=""><b>Seneca <small>Ground School</small></b></a>
 <nav aria-label="Study areas">${courses.map(([name, , start, , icon], i) => go('lesson/' + start, ic(icon) + name, area === i ? 'here' : '')).join('')}${extra.map(([r, l, icon]) => go(r, ic(icon) + l, view === r.split('/')[0] || (view === 'read' && area < 0 && r === 'library') ? 'here' : '')).join('')}</nav>
 <div class="actions">${act('search', ic('search', 19) + '<span>Search</span><kbd>' + (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K') + '</kbd>', 'searchBtn', 'aria-label="Search academy"')}${ico('theme', dark ? 'sun' : 'moon', 'Change color theme')}</div>`
  const selected = $('#head nav .here')
  if (selected)
    $('#head nav').scrollLeft = Math.max(
      0,
      selected.offsetLeft + selected.offsetWidth / 2 - $('#head nav').clientWidth / 2,
    )
  document.body.classList.toggle('dark', dark)
  document.body.classList.toggle('large', large)
  $$('#head .here, #links .selected').forEach((x) => x.setAttribute('aria-current', 'page'))
}
function mobileNav() {
  return `<div class="mobile mobileNav"><div class="row"><b>Ground school</b>${ico('closemenu', 'close', 'Close navigation')}</div><div class="mobileLinks">${courses.map(([name, , s, , icon]) => go('lesson/' + s, ic(icon) + name)).join('')}${go('labs', ic('lab') + 'Labs')}${go('exam/all', ic('quiz') + 'Oral exam')}${go('library', ic('library') + 'Library')}${go('saved', ic('star') + 'Saved')}</div></div>`
}
const filterBox = (placeholder) =>
  `<label class="filter">${ic('search', 16)}<input type="search" id="filter" placeholder="${placeholder}" aria-label="${placeholder}"></label>`
function side() {
  const el = $('#left')
  let top = '',
    links = ''
  if (view === 'read') {
    const k = reading,
      b = books[k],
      idx = chapter(k, page),
      items = chapterItems(k, page)
    const last = items.findLastIndex((x) => x[1] <= page)
    top = `${go(b.first && idx >= 0 && idx < b.count ? 'lesson/' + (b.first + idx) : 'library', ic('back', 16) + (b.first && idx >= 0 && idx < b.count ? 'Study guide' : 'Library'), 'backlink')}<h2>${b.short}</h2><select id="chapters" aria-label="Change chapter">${[1, ...b.start].map((n, i) => `<option value="${n}" ${i - 1 === idx ? 'selected' : ''}>${i > 0 && i <= b.count ? pad(i) + ' · ' : ''}${E(label(k, n))}</option>`).join('')}</select>${filterBox('Find a section')}`
    links =
      items
        .map(([s, n, l, pg], i) =>
          go(
            'read/' + k + '/' + n,
            `<span>${E(s)}</span><small>${pg}</small>`,
            'item sectionLink ' + (i === last ? 'selected ' : '') + 'depth' + Math.min(2, l),
          ),
        )
        .join('') || '<p>Select a chapter or use the page controls.</p>'
  } else if (area >= 0) {
    const [, name, start, end] = courses[area],
      count = done.filter((n) => n >= start && n < end).length
    top = `<small class="cap">Course progress</small><div class="row"><h2>${name}</h2><span class="count">${count} / ${end - start}</span></div><progress aria-label="Course progress" value="${count}" max="${end - start}"></progress>${filterBox(area > 1 ? 'Filter chapters' : 'Filter lessons')}`
    links = M.slice(start, end)
      .map((m, j) => {
        const i = j + start
        return (
          (j === 0 || m.group !== M[i - 1].group
            ? `<h3>${area === 0 ? E(m.group.split(' · ')[1]) : area === 1 ? 'Case studies' : 'Chapters'}</h3>`
            : '') +
          go(
            'lesson/' + i,
            `<span class="num">${done.includes(i) ? ic('check', 15) : pad(j + 1)}</span><span>${E(title(m))}</span>${i === current ? ic('right', 14) : ''}`,
            'item ' + (i === current ? 'selected' : ''),
          )
        )
      })
      .join('')
  } else {
    top = '<small class="cap">Study center</small><h2>Learning tools</h2>'
    links =
      [
        ['exam/all', 'quiz', 'Oral examination'],
        ['exam/scenarios', 'alert', 'Emergency scenarios'],
        ['labs', 'lab', 'Interactive labs'],
        ['library', 'library', 'Reference library'],
        ['saved', 'star', 'Saved lessons'],
      ]
        .map(([r, icon, s]) => go(r, ic(icon) + s, 'item ' + (route() === r ? 'selected' : '')))
        .join('') +
      '<h3>Reference manuals</h3>' +
      Object.entries(books)
        .map(([k, b]) => go('read/' + k + '/' + read('at-' + k, b.start[0]), ic('book') + b.short, 'item'))
        .join('') +
      link('POH-761-577.pdf', 'Piper 761-577', 'item')
  }
  el.innerHTML =
    mobileNav() +
    '<div class="sideTop">' +
    top +
    '</div><div id="links">' +
    links +
    '<p id="empty" hidden>No matches here. Try academy search.</p></div><div class="sideEnd">' +
    go('saved', ic('star') + 'Saved lessons <span>' + saved.length + '</span>') +
    '</div>'
  const active = $('#links .selected')
  if (active) active.setAttribute('aria-current', 'page')
  if (active) $('#links').scrollTop = Math.max(0, active.offsetTop - $('#links').clientHeight / 3)
  if ($('#filter'))
    $('#filter').oninput = (e) => {
      const val = norm(e.target.value)
      let hits = 0
      $$('#links .item').forEach((a) => {
        a.hidden = !norm(a.innerText || a.textContent).includes(val)
        if (!a.hidden) hits++
      })
      $$('#links h3').forEach((h) => (h.hidden = !!val))
      $('#empty').hidden = !!hits
    }
  if ($('#chapters'))
    $('#chapters').onchange = (e) => (location.hash = 'read/' + reading + '/' + e.target.value)
}
function crumb(s, tail = '', tools = '') {
  return `<div class="crumb"><div>${s}${tail ? ic('right', 13) + '<strong>' + tail + '</strong>' : ''}</div><div class="actions">${tools}</div></div>`
}
const intro = (k, t, p) => `<div class="intro"><small class="cap">${k}</small><h1>${t}</h1><p>${p}</p></div>`
const safetyText =
  'Study only. Piper 761-577 covers S/N 34-7450001–34-7450220. The current aircraft AFM, supplements, placards and applicable checklists govern.'
const warning = (s) => `<div class="notice">${ic('info', 19)}<div>${s}</div></div>`
const recordText = () =>
  persistent
    ? 'Progress and saved lessons stay in this browser.'
    : 'Browser storage unavailable. Progress lasts only for this session.'
function details(title, body, open = false) {
  return `<details ${open ? 'open' : ''}><summary>${title}${ic('down', 17)}</summary>${body}</details>`
}
function topics(k, n) {
  return chapterItems(k, n)
    .map(([s, p, l, pg]) =>
      go(
        'read/' + k + '/' + p,
        `<span>${E(s)}</span><small>${pg}</small>`,
        'item sectionLink depth' + Math.min(l, 2),
      ),
    )
    .join('')
}
function study(i) {
  const m = M[i],
    k = m.key,
    s = m.case,
    c = courses[m.course],
    first = k ? books[k].start[m.number - 1] : 0
  const isCase = m.course === 1
  const category = k
    ? books[k].short + ' · Chapter ' + pad(m.number)
    : isCase
      ? 'Emergency · Case ' + pad(m.number)
      : 'PA-34-200 · Lesson ' + pad(m.number)
  const tag = k ? 'Chapter' : isCase ? 'Case' : 'Lesson'
  const readTime = Math.ceil(
    (s.join(' ') + m.supplement.join(' ') + m.body.join(' ')).split(/\s+/).length / 190,
  )
  let content = [],
    outline = []
  function section(id, h, html, cls = '') {
    outline.push([id, h])
    content.push(`<section id="${id}" class="unit ${cls}"><h2>${E(h)}</h2>${html}</section>`)
  }
  const safety = k
    ? 'FAA study edition. Check current rules, advisories and aircraft procedures before applying this material.'
    : safetyText
  let special = ''
  if ([1, 17, 19, 32, 36].includes(i))
    special =
      ' <b>Flap limit conflict.</b> VB-563 p. 3-2 specifies 125 MPH CAS. Higher staged speeds in PEA training material are not authorized by this AFM.'
  if (i === 37)
    special =
      ' <b>Overspeed exception.</b> Read VB-563 §II.C.19, PDF 74. It warns that the propeller will not feather in the overspeed described. Do not combine the school sequence with this procedure.'
  if (i === 16 || i === 1)
    special +=
      ' With rear cabin and cargo doors removed, §II.C.18 specifies 81 MPH CAS for minimum single-engine control.'
  if (k) {
    const range = bounds(k, first),
      items = chapterItems(k, first)
    content.push(
      `<div class="readerCard">${go('read/' + k + '/' + first, ic('book') + 'Read full chapter ' + ic('next', 17), 'primary')}<span>${range[1] - first + 1} pages · ${items.length} entries</span></div>`,
    )
  }
  if (isCase)
    content.push(
      `<div class="afm"><small class="cap">Piper source · PDF ${poh[i]}</small>${link('POH-761-577.pdf#page=' + poh[i], emergencyRef[i - 28])}<p>Use the source for order, conditions and exceptions. PEA Rev. 3 is a school training reference. This discussion is for ground study.</p></div>`,
    )
  const prose = (arr) =>
    arr
      .map((x) => {
        const pos = x.indexOf(' — ')
        const has = pos > 0 && pos < 86
        let body = has ? x.slice(pos + 3) : x
        return (
          (has ? '<h3>' + E(x.slice(0, pos).replace(/^\d+\. /, '')) + '</h3>' : '') +
          '<p>' +
          E(body.charAt(0).toUpperCase() + body.slice(1)) +
          '</p>'
        )
      })
      .join('')
  const mid = m.body.length >= 5 ? Math.ceil(m.body.length / 2) : m.body.length
  if (k) section('principles', m.supplement[0], prose(m.supplement.slice(1)), 'prose')
  section(
    'concept',
    subheads[i] || (k ? 'Chapter in context' : 'Recognition and reasoning'),
    prose(m.body.slice(0, mid)),
    'prose',
  )
  if (mid < m.body.length)
    section(
      'application',
      k ? 'Applying the principles' : isCase ? 'Decisions and consequences' : 'System behavior',
      prose(m.body.slice(mid)),
      'prose',
    )
  if (!k && m.supplement.length) section('principles', m.supplement[0], prose(m.supplement.slice(1)), 'prose')
  if (isCase)
    section(
      'crosscheck',
      'Trace the source',
      '<div class="readingList">' +
        casesPiper[i - 28]
          .map(([p, t]) =>
            link(
              'POH-761-577.pdf#page=' + p,
              ic('book') +
                '<span><b>' +
                E(t) +
                '</b><small>Piper 761-577 · PDF ' +
                p +
                ' · ' +
                (p >= 65 && p <= 74
                  ? 'AFM emergency procedures'
                  : p >= 55 && p <= 60
                    ? 'AFM limitations'
                    : 'Related reference') +
                '</small></span>',
            ),
          )
          .join('') +
        '</div>',
    )
  if (labMap[i]) section('model', labMap[i].name, labMarkup(labMap[i]))
  if ([4, 22, 23, 24, 25, 26, 27].includes(i))
    content.push(
      goLab(
        'rsa-lab.html',
        'Open the RSA-5 engineering lab',
        'Explore servo operating states and nozzle flow.',
      ),
    )
  if ([17, 19, 67, 72, 75].includes(i))
    content.push(
      goLab('maneuvers.html', 'Open maneuver trainer', 'Practice PEA maneuver briefings and recall.'),
    )
  section(
    'worked',
    s[0],
    `<div class="story"><small class="cap">${isCase ? 'Scenario debrief' : 'Worked example'}</small><h3>${E(s[1])}</h3><p>${E(s[2])}</p><h3>${E(s[3])}</h3><p>${E(s[4])}</p></div>`,
    'prose',
  )
  if (!k && !isCase && m.facts.length)
    section(
      'data',
      'Reference data',
      `<dl>${m.facts.map(([a, b]) => '<div><dt>' + E(a) + '</dt><dd>' + E(b) + '</dd></div>').join('')}</dl>`,
    )
  const refs = m.refs.map((r) => ({ k: r[0], n: +r.slice(1) }))
  const figs = m.figs.map((n) => ({ k: 'o', n }))
  const art = [...figs, ...refs]
  section(
    'illustrations',
    'Illustrations and schematics',
    `<div class="gallery">${art
      .map(({ k, n }) => {
        const b = books[k]
        return `<figure><button class="plate" data-do="zoom" aria-label="Enlarge ${k === 'o' ? figureName[n] : b.short + ' page ' + n}">${k === 'o' ? `<img src="poh-${n}.jpg" loading="lazy" alt="${figureName[n]}">` : plate(k, n)}<span>${ic('expand', 17)}</span></button><figcaption>${k === 'o' ? link('POH-761-577.pdf#page=' + n, figureName[n]) : go('read/' + k + '/' + n, b.short + ' · p. ' + n + ic('next', 14))}<small>${k === 'o' ? 'Piper · PDF ' + n : E(label(k, n))}</small></figcaption></figure>`
      })
      .join('')}</div>`,
  )
  if (k)
    section(
      'contents',
      'Chapter sections',
      go(
        'read/' + k + '/' + first + '?continuous',
        ic('book') + 'Read chapter continuously',
        'secondary continuousLink',
      ) +
        `<p>Choose a heading to open its printed page. Multiple headings can share a page.</p><div class="contents">${topics(k, first)}</div>`,
    )
  else
    section(
      'engineering',
      'Further reading',
      `<div class="readingList">${refs.map(({ k, n }) => go('read/' + k + '/' + n, ic('book') + '<span><b>' + E(label(k, n)) + '</b><small>' + books[k].code + ' · PDF ' + n + '</small></span>' + ic('right', 16))).join('')}</div>`,
    )
  section(
    'review',
    'Oral review',
    m.questions.map(([q, a]) => details(E(q), '<p>' + E(a) + '</p>')).join('') +
      go('exam/' + i, ic('quiz') + 'Start oral exam', 'primary'),
  )
  section(
    'sources',
    'Sources and applicability',
    `<p>${E(m.source)}</p><p>${E(m.amt)}</p><div class="sourceLinks">${k ? link(books[k].home, 'FAA handbook and updates') : link('POH-761-577.pdf#page=' + poh[i], 'Piper manual · PDF ' + poh[i])}${[4, 22, 23, 24, 25, 26, 27].includes(i) ? link('https://precisionairmotive.com/wp-content/uploads/2019/06/15-338e.pdf', 'Precision Airmotive 15-338E') : ''}${go('library', 'Source library ' + ic('right', 14))}</div><p>${k ? 'FAA page images preserve the original layout. Text view is automatically extracted. Use the page image for diagrams, tables, equations and precise wording.' : 'Piper’s Information Manual includes the approved VB-563 portion. School references refer to Phoenix East Aviation PA-34-200 FSM, Rev. 3, September 2025. Confirm the current version with your instructor.'}</p>`,
    'sources',
  )
  $('#content').innerHTML =
    crumb(
      'Ground school',
      E(c[1]),
      act('font', 'Aa', 'square', 'aria-label="Toggle larger text"') +
        ico(
          'save',
          'star',
          saved.includes(i) ? 'Remove bookmark' : 'Save lesson',
          saved.includes(i) ? 'marked' : '',
        ) +
        act(
          'done',
          ic('check', 16) + (done.includes(i) ? 'Completed' : 'Mark complete'),
          'complete ' + (done.includes(i) ? 'finished' : ''),
        ),
    ) +
    `<div class="hero"><div><small class="cap">${category}</small><h1>${E(title(m))}</h1><div class="meta"><span>${ic('clock', 16)}${readTime} min guide</span><span>${ic('quiz', 16)}${m.questions.length} questions</span></div></div><img src="seneca.svg" alt="Seneca I illustrated plan view"></div>
 <div class="lesson"><article>${warning(safety + special)}${content.join('')}
 <div class="pager">${i ? go('lesson/' + (i - 1), ic('back') + 'Previous', 'secondary') : ''}${act('done', done.includes(i) ? 'Completed' : 'Mark complete', 'secondary')}${i < M.length - 1 ? go('lesson/' + (i + 1), 'Next ' + ic('next'), 'primary') : ''}</div></article>
 <aside class="outline"><small class="cap">On this page</small>${outline.map(([id, h]) => act('scroll', E(h), '', 'data-target="' + id + '"')).join('')}
 <div class="studyActions">${go('exam/' + i, ic('quiz') + 'Oral exam', 'primary')}${k ? go('read/' + k + '/' + first, ic('book') + 'Full chapter', 'secondary') : link('POH-761-577.pdf#page=' + poh[i], 'Piper manual', 'secondary')}</div></aside></div>`
  if (labMap[i]) wireLab(labMap[i])
  lazyArt()
  track()
}
function track() {
  const line = $$('.outline [data-target]')
  let on = line[0]
  for (const a of line)
    if (document.getElementById(a.dataset.target).getBoundingClientRect().top <= 144) on = a
  line.forEach((a) => a.classList.toggle('current', a === on))
}
window.addEventListener('scroll', track, { passive: true })
// Keep recent eight-page packs in a bounded cache. The first 32 bytes are 8 little-endian image lengths.
const packCache = new Map(),
  texts = new Map()
function plate(k, n) {
  return `<img class="lazy" data-key="${k}" data-n="${n}" alt="${books[k].short}, PDF page ${n} · ${E(label(k, n))}">`
}
async function showPlate(img) {
  const k = img.dataset.key,
    n = +img.dataset.n,
    start = n - ((n - 1) % 8),
    key = k + start
  try {
    if (!packCache.has(key)) {
      if (packCache.size >= 8) packCache.delete(packCache.keys().next().value)
      packCache.set(
        key,
        fetch('reader/' + key + '.bin').then((r) => {
          if (!r.ok) throw Error('Unavailable')
          return r.arrayBuffer()
        }),
      )
    }
    const buf = await packCache.get(key),
      head = new DataView(buf)
    let off = 32
    for (let j = 0; j < n - start; j++) off += head.getUint32(j * 4, true)
    const size = head.getUint32((n - start) * 4, true)
    if (!img.isConnected) return
    if (!size || off + size > buf.byteLength) throw Error('Empty page')
    const url = URL.createObjectURL(new Blob([buf.slice(off, off + size)], { type: 'image/avif' }))
    img.onload = () => {
      URL.revokeObjectURL(url)
      img.classList.add('loaded')
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      img.alt = 'Image unavailable. Use the PDF source.'
    }
    img.src = url
  } catch {
    packCache.delete(key)
    img.alt = 'Page unavailable. Open the PDF or retry.'
  }
}
const watch = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        watch.unobserve(e.target)
        showPlate(e.target)
      }
    }),
  { rootMargin: '240px' },
)
function lazyArt() {
  watch.disconnect()
  $$('img.lazy').forEach((el) => watch.observe(el))
}
function getText(k, n) {
  const key = k + Math.floor((n - 1) / 100)
  if (!texts.has(key))
    texts.set(
      key,
      fetch('book/' + key + '.json')
        .then((r) => r.json())
        .catch((e) => {
          texts.delete(key)
          throw e
        }),
    )
  return texts.get(key).then((a) => a[(n - 1) % 100])
}
function zoom(img) {
  if (!img) return
  const el = $('#zoom')
  el.innerHTML =
    '<div class="row"><b>' +
    E(img.alt) +
    '</b>' +
    act('magnify', 'Zoom in', 'secondary') +
    ico('dismiss', 'close', 'Close viewer') +
    '</div><div class="zoomScroll"></div>'
  const copy = img.cloneNode()
  $('#zoom .zoomScroll').append(copy)
  el.showModal()
  if (copy.dataset.key) {
    copy.removeAttribute('src')
    showPlate(copy)
  }
}
function reader(k, n) {
  const b = books[k],
    idx = chapter(k, n),
    j = b.first + idx
  save('at-' + k, n)
  const buttons = `<div class="readerTools"><div>${act('plate', ic('book', 16) + 'Page', mode === 'plate' ? 'on' : '')}${act('text', 'Aa Text', mode === 'text' ? 'on' : '') + act('continuous', 'Chapter', mode === 'continuous' ? 'on' : '')}</div><form id="goto">${act('prev', ic('back'), '', `type="button" aria-label="Previous page" ${n <= 1 ? 'disabled' : ''}`)}<input aria-label="PDF page" value="${n}" type="number" min="1" required max="${b.pages}"><span>/ ${b.pages}</span>${act('next', ic('next'), '', `type="button" aria-label="Next page" ${n === b.pages ? 'disabled' : ''}`)}</form>${link(b.url + '#page=' + n, 'FAA PDF', 'pdfBtn')}</div>`
  $('#content').innerHTML =
    crumb(b.code, numbered(k, n), act('menu', ic('lists') + 'Sections', 'mobile secondary')) +
    `<div class="readerTitle"><small class="cap">${b.name}</small><h1>${E(label(k, n))}</h1></div>${buttons}<div id="reading"></div><div class="pager">${n > 1 ? go('read/' + k + '/' + (n - 1), ic('back') + 'Previous', 'secondary') : ''}${n < b.pages ? go('read/' + k + '/' + (n + 1), 'Next page ' + ic('next'), 'primary') : ''}</div><p class="note">FAA source · PDF page ${n}. Use the original for charts, figures and exact wording. ${b.first && idx >= 0 && idx < b.count ? go('lesson/' + j, 'Return to the study guide') : go('library', 'All handbooks')}</p>`
  $('#goto').onsubmit = (e) => {
    e.preventDefault()
    location.hash = 'read/' + k + '/' + $('#goto input').value
  }
  if (mode === 'continuous') {
    const [start, end] = bounds(k, n),
      spot = $('#reading')
    spot.className = 'prose pageText'
    spot.innerHTML =
      warning(
        'Continuous text view is automatically extracted. It can omit or misorder captions, equations, tables and text. Use the illustrated page or the FAA PDF for exact material.',
      ) + '<div class="chapterText"></div>'
    const pages = Array.from({ length: end - start + 1 }, (_, i) => i + start)
    Promise.all(pages.map((x) => getText(k, x)))
      .then((data) => {
        if (!spot.isConnected) return
        spot.querySelector('.chapterText').innerHTML = data
          .map((lines, j) => {
            const num = start + j
            return (
              '<section id="source' +
              num +
              '"><div class="row break"><small class="cap">' +
              numbered(k, num) +
              ' · PDF ' +
              num +
              '</small>' +
              act('original', ic('expand', 16) + 'Illustrated page', 'secondary', 'data-page="' + num + '"') +
              '</div>' +
              lines
                .map((x) =>
                  x.startsWith('#')
                    ? '<h3>' + E(x.slice(1)) + '</h3>'
                    : x.startsWith('~')
                      ? act('original', E(x.slice(1)), 'textFigure', 'data-page="' + num + '"')
                      : '<p>' + E(x.replace(/^[⦁•] ?/, '')) + '</p>',
                )
                .join('') +
              '</section>'
            )
          })
          .join('')
        if (n !== start) $('#source' + n)?.scrollIntoView()
      })
      .catch(() => (spot.innerHTML = act('plate', 'Open original', 'primary')))
  } else if (mode === 'plate') {
    $('#reading').innerHTML =
      '<button class="pagePlate" data-do="zoom" aria-label="Enlarge page">' + plate(k, n) + '</button>'
    lazyArt()
  } else {
    const spot = $('#reading')
    spot.innerHTML = '<p>Loading text…</p>'
    getText(k, n)
      .then((lines) => {
        spot.className = 'prose pageText'
        spot.innerHTML =
          warning(
            'Extracted reading view. Columns, figures and symbols can be incomplete or out of order. Switch to Page for the original.',
          ) +
          (lines
            .map((x) =>
              x.startsWith('#')
                ? '<h3>' + E(x.slice(1)) + '</h3>'
                : x.startsWith('~')
                  ? act('plate', E(x.slice(1)), 'textFigure')
                  : '<p>' + E(x.replace(/^[⦁•] ?/, '')) + '</p>',
            )
            .join('') || '<p>This page has no readable text.</p>') +
          act('plate', ic('book') + 'View original page', 'secondary')
      })
      .catch(() => (spot.innerHTML = act('plate', 'Read the illustrated page', 'primary')))
  }
}
function library() {
  $('#content').innerHTML =
    intro(
      'Source library',
      'Flight and engineering manuals',
      'Open a chapter, return to your last page or consult the full publisher PDF. The printed page label may differ from the PDF page number.',
    ) +
    warning(
      'Handbooks explain principles. Check current FAA rules, addenda, charts and forecasts separately. A maintenance example may show a different system from the one installed in your airplane.',
    ) +
    Object.entries(books)
      .map(
        ([k, b]) =>
          `<section class="volume"><small class="cap">${b.code} · ${b.pages.toLocaleString('en-US')} pages</small><h2>${b.name}</h2><div class="bar">${go('read/' + k + '/' + read('at-' + k, b.start[0]), ic('book') + (read('at-' + k, 0) ? 'Continue on p. ' + read('at-' + k, 0) : 'Start reading'), 'primary')}${link(b.url, 'Full FAA PDF', 'secondary')}${b.home ? link(b.home, 'FAA updates') : ''}</div>${details('Browse chapters and reference sections', [1, ...b.start].map((n, i) => go('read/' + k + '/' + n, '<span>' + (i && i <= b.count ? pad(i) + ' · ' : '') + E(label(k, n)) + '</span><small>p. ' + n + '</small>', 'item sectionLink')).join(''))}</section>`,
      )
      .join('') +
    `<section class="volume"><small class="cap">Piper 761-577 · 166 pages</small><h2>Seneca I Information Manual</h2><p>${safetyText}</p>${link('POH-761-577.pdf', 'Open Piper PDF', 'primary')}${details('Piper sections', sections.map(([s, n]) => link('POH-761-577.pdf#page=' + n, E(s) + ' · p. ' + n, 'item')).join(''))}<p>PEA PA-34-200 Flight Standards Manual, Rev. 3, September 2025, is cited by section for training context. Use your school copy to verify current procedures. In particular, the staged flap calls differ from the 125 MPH CAS maximum in the supplied AFM.</p></section>
 <section class="volume"><small class="cap">Additional references</small><h2>Regulations and technical publications</h2><div class="sourceLinks">${link('https://www.ecfr.gov/current/title-14', '14 CFR')}${link('https://www.faa.gov/air_traffic/publications/', 'FAA air traffic publications')}${link('https://www.faa.gov/training_testing/testing/acs', 'Airman Certification Standards')}${link('https://precisionairmotive.com/wp-content/uploads/2019/06/15-338e.pdf', 'Precision Airmotive 15-338E')}${link('https://precisionairmotive.com/wp-content/uploads/2019/06/WALLCHART_rsa.pdf', 'RSA wall chart')}</div><p>Handbook page images and extracted text are from the FAA editions identified above. Original illustration credits are in the acknowledgments of each volume. This independent resource is not an FAA or Piper publication.</p></section>`
}
function savedLessons() {
  $('#content').innerHTML =
    intro('Personal study', 'Saved lessons', recordText()) +
    (saved.length
      ? saved
          .map((i) => go('lesson/' + i, ic('star') + E(title(M[i])) + ic('right'), 'item savedItem'))
          .join('')
      : warning('Use the bookmark at the top of a lesson to save it here.')) +
    `<h2>Completed · ${done.length} / 81</h2>${done.map((i) => go('lesson/' + i, ic('check') + E(title(M[i])), 'item savedItem')).join('')}`
}
function shuffle(list) {
  for (let j = list.length - 1; j > 0; j--) {
    const n = Math.floor(Math.random() * (j + 1))
    ;[list[j], list[n]] = [list[n], list[j]]
  }
  return list
}
function startQuiz(id) {
  const pool = bank.filter(
    (x) =>
      id === 'all' ||
      (id === 'scenarios' && x.case && M[x.i].course === 1) ||
      (id === 'new' && x.case) ||
      (id === 'saved' && saved.includes(x.i)) ||
      id === 'c' + M[x.i].course ||
      String(x.i) === id,
  )
  quiz = { id, list: shuffle(pool), idx: 0, open: false, missed: [] }
  displayQuiz()
}
function displayQuiz() {
  const { id, list, idx, open, missed } = quiz,
    q = list[idx],
    m = q && M[q.i]
  const sets = [
    ['all', 'All ' + bank.length + ' questions'],
    ['scenarios', 'Emergency scenarios'],
    ['new', 'All applied cases'],
    ['saved', 'Saved lessons'],
    ...courses.map(([s], i) => ['c' + i, s]),
    ...M.map((m, i) => [i, title(m)]),
  ]
  $('#content').innerHTML =
    intro(
      'Practice · Self-assessment',
      'Oral examination',
      'Answer aloud before revealing the explanation. Grade your recall and repeat the questions you missed.',
    ) +
    `
 <div class="bar"><select id="qset" aria-label="Question bank">${sets.map(([v, s]) => `<option value="${v}" ${v == id ? 'selected' : ''}>${E(s)}</option>`).join('')}</select>${act('restart', 'Reshuffle', 'secondary')}</div>
 <div class="quizBox">${
   q
     ? `<div class="row"><small class="cap">${idx + 1} / ${list.length}</small><span>Recalled ${idx - missed.length} of ${idx}</span></div><progress value="${idx}" max="${list.length}"></progress><small class="cap">${E(title(m))}</small><h2>${E(q.q)}</h2>
 ${open ? `<div class="prose"><p>${E(q.a)}</p>${!q.case ? details('Explore the reasoning in this lesson', m.body.map((x) => '<p>' + E(x) + '</p>').join('')) : ''}</div><p class="note">${E(m.source)}</p><div class="bar">${act('miss', 'Review again', 'secondary')}${act('pass', ic('check') + 'Recalled', 'primary')}${link('#lesson/' + q.i, 'Study lesson')}</div>` : act('reveal', 'Reveal answer', 'primary')}`
     : list.length
       ? `<h2>Round complete</h2><p>You recalled ${idx - missed.length} of ${idx} questions.</p>${missed.length ? act('retry', 'Review ' + missed.length + ' missed questions', 'primary') : act('restart', 'Practice again', 'primary')}`
       : '<p>Save a lesson first or choose a different set.</p>'
 }</div>${warning(safetyText)}`
  $('#qset').onchange = (e) => (location.hash = 'exam/' + e.target.value)
}
const norm = (x) =>
  x
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]/g, '')
const searchRows = []
const add = (r, s, type, body = '', kind = 'Lessons') =>
  searchRows.push({ r, s, type, kind, name: norm(s), text: norm(type + body) })
function index() {
  M.forEach((m, i) => {
    add(
      'lesson/' + i,
      title(m),
      courses[m.course][0] + ' · ' + pad(m.number),
      [...m.body, ...m.facts.flat(), ...m.case, ...m.supplement].join(' '),
    )
    m.questions.forEach(([q, a], j) => add('lesson/' + i + '?review' + j, q, title(m), a, 'Orals'))
  })
  for (const [k, rows] of Object.entries(toc))
    for (const [s, n] of rows)
      add('read/' + k + '/' + n, s, books[k].short + ' · PDF ' + n, label(k, n), 'Sections')
  for (const [k, lab] of Object.entries(labs)) add('labs/' + k, lab.name, 'Interactive lab')
}
let loadingText = 0
async function fullIndex() {
  if (loadingText) return
  loadingText = 1
  let failures = 0
  const jobs = []
  for (const [k, b] of Object.entries(books)) for (let n = 1; n <= b.pages; n += 100) jobs.push([k, n, b])
  async function worker() {
    while (jobs.length) {
      const [k, start, b] = jobs.shift()
      try {
        await getText(k, start)
        for (let n = start; n < start + 100 && n <= b.pages; n++) {
          const lines = await getText(k, n)
          add('read/' + k + '/' + n, label(k, n), b.short + ' · PDF ' + n, lines.join(' '), 'Pages')
        }
      } catch {
        failures++
      }
    }
  }
  await Promise.all([worker(), worker(), worker()])
  loadingText = failures ? 3 : 2
  if ($('#find').open) results()
}
function results() {
  const term = $('#term').value,
    words = term.toLowerCase().split(/\s+/).map(norm).filter(Boolean),
    filter = $('#scope').value,
    exact = norm(term)
  let matches = []
  for (const row of searchRows) {
    if (filter !== 'All' && filter !== row.kind) continue
    if (words.every((w) => row.name.includes(w) || row.text.includes(w))) {
      let score =
        (row.name === exact
          ? 40
          : row.name.includes(exact)
            ? 20
            : words.every((w) => row.name.includes(w))
              ? 10
              : 0) + { Lessons: 6, Sections: 4, Orals: 2, Pages: 0 }[row.kind]
      matches.push({ row, score })
    }
  }
  matches.sort((a, b) => b.score - a.score)
  const top = matches.slice(0, 100)
  $('#results').innerHTML =
    `<div class="note">${matches.length > 100 ? 'First 100 of ' : ''}${matches.length} matches${loadingText === 1 ? ' · Indexing handbook pages…' : loadingText === 3 ? ' · Some source pages unavailable' : ''}</div>` +
    top
      .map(({ row: r }) =>
        go(
          r.r,
          ic(r.kind === 'Orals' ? 'quiz' : r.kind === 'Lessons' ? 'plane' : 'book') +
            '<span><b>' +
            E(r.s) +
            '</b><small>' +
            E(r.type) +
            '</small></span>',
          'item',
        ),
      )
      .join('') +
    (!top.length ? '<p>Try a shorter term or a different collection.</p>' : '')
}
function find() {
  $('#find').innerHTML =
    `<div class="row">${ic('search', 23)}<input type="search" id="term" aria-label="Search" placeholder="Search lessons, questions and manuals" autocomplete="off">${ico('dismiss', 'close', 'Close search')}</div><select id="scope" aria-label="Search in">${['All', 'Lessons', 'Sections', 'Orals', 'Pages'].map((s) => '<option>' + s + '</option>').join('')}</select><div id="results"></div>`
  $('#find').showModal()
  $('#term').focus()
  let timer
  $('#term').oninput = () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      if ($('#find').open) {
        fullIndex()
        results()
      }
    }, 100)
  }
  $('#scope').onchange = () => {
    results()
    fullIndex()
  }
  results()
  $('#term').onkeydown = (e) => {
    if (e.key === 'Enter') {
      results()
      $('#results a')?.click()
    }
    if (e.key === 'ArrowDown') $('#results a')?.focus()
  }
}
function menu(open) {
  document.body.classList.toggle('showMenu', open)
  if (open) {
    $('#left button')?.focus()
    const selected = $('#links .selected')
    if (selected) $('#links').scrollTop = Math.max(0, selected.offsetTop - $('#links').clientHeight / 3)
  }
}
function route() {
  return location.hash.slice(1) || 'lesson/0'
}
function render(reset = true) {
  const [path, anchor] = route().split('?'),
    [type, arg, number] = path.split('/')
  if (view === 'read' && type !== 'read' && mode === 'continuous') mode = 'plate'
  view = type
  area = -1
  if (
    type === 'read' &&
    Object.hasOwn(books, arg) &&
    Number.isInteger(+number) &&
    +number >= 1 &&
    +number <= books[arg].pages
  ) {
    page = +number
    reading = arg
    if (books[arg].first) area = arg === 'p' ? 2 : 3
    if (anchor === 'continuous') mode = 'continuous'
    reader(arg, page)
  } else if (type === 'exam') startQuiz(arg || 'all')
  else if (type === 'library') library()
  else if (type === 'labs') renderLabs(Object.hasOwn(labs, arg) ? arg : 'governor')
  else if (type === 'saved') savedLessons()
  else {
    view = 'lesson'
    current = type === 'lesson' && Number.isInteger(+arg) && M[+arg] ? +arg : 0
    area = getCourse(current)
    study(current)
  }
  chrome()
  side()
  document.title = ($('#content h1')?.innerText || 'Study') + ' | Seneca Ground School'
  if (reset) {
    window.scrollTo(0, 0)
    $('#content').focus({ preventScroll: true })
  }
  if (anchor?.startsWith('review')) {
    const target = $$('#review details')[Number(anchor.slice(6))]
    if (target) {
      target.open = true
      target.scrollIntoView()
    }
  }
}
document.addEventListener('click', (e) => {
  const anchor = e.target.closest('a')
  if (anchor) {
    if (anchor.closest('dialog')) anchor.closest('dialog').close()
    menu(false)
    if (anchor.hash && anchor.hash === location.hash && !anchor.target) {
      e.preventDefault()
      render()
    }
    return
  }
  if (e.target === $('#shade')) menu(false)
  if (e.target.matches('dialog')) e.target.close()
  const btn = e.target.closest('[data-do]')
  if (!btn) return
  const a = btn.dataset.do
  if (a === 'menu') menu(true)
  if (a === 'closemenu') menu(false)
  if (a === 'theme') {
    dark = !dark
    save('dark', dark)
    chrome()
  }
  if (a === 'font') {
    large = !large
    save('large', large)
    chrome()
  }
  if (a === 'save' || a === 'done') {
    const arr = a === 'save' ? saved : done,
      idx = arr.indexOf(current)
    if (idx === -1) arr.push(current)
    else arr.splice(idx, 1)
    save(a === 'save' ? 'marks' : 'lessons', arr)
    side()
    const star = $('[data-do=save]'),
      label = saved.includes(current) ? 'Remove bookmark' : 'Save lesson'
    star.setAttribute('aria-label', label)
    star.title = label
    star.classList.toggle('marked', saved.includes(current))
    $$('[data-do=done]').forEach((x) => {
      x.innerHTML = ic('check', 16) + (done.includes(current) ? 'Completed' : 'Mark complete')
      x.classList.toggle('finished', done.includes(current))
    })
  }
  if (a === 'scroll')
    document
      .getElementById(btn.dataset.target)
      .scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' })
  if (a === 'search') find()
  if (a === 'dismiss') btn.closest('dialog').close()
  if (a === 'zoom') zoom(btn.querySelector('img'))
  if (a === 'magnify') btn.textContent = $('.zoomScroll').classList.toggle('big') ? 'Fit page' : 'Zoom in'
  if (a === 'next' || a === 'prev') location.hash = 'read/' + reading + '/' + (page + (a === 'next' ? 1 : -1))
  if (a === 'original') {
    const temp = document.createElement('template')
    temp.innerHTML = plate(reading, +btn.dataset.page)
    zoom(temp.content.firstChild)
  }
  if (a === 'text' || a === 'plate' || a === 'continuous') {
    mode = a
    save('reader', mode === 'continuous' ? 'plate' : mode)
    reader(reading, page)
    window.scrollTo(0, 0)
  }
  if (a === 'restart') startQuiz(quiz.id)
  if (a === 'reveal') {
    quiz.open = true
    displayQuiz()
  }
  if (a === 'pass' || a === 'miss') {
    if (a === 'miss') quiz.missed.push(quiz.list[quiz.idx])
    quiz.idx++
    quiz.open = false
    displayQuiz()
    window.scrollTo(0, 0)
  }
  if (a === 'retry') {
    quiz.list = shuffle(quiz.missed)
    quiz.idx = 0
    quiz.open = false
    quiz.missed = []
    displayQuiz()
  }
})
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') menu(false)
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !$('dialog[open]')) {
    e.preventDefault()
    find()
  }
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || $('dialog[open]')) return
  if (e.key === '/' && !e.ctrlKey) {
    e.preventDefault()
    find()
  }
  if (view === 'read' && !e.altKey && !e.metaKey && !e.ctrlKey) {
    if (e.key === 'ArrowRight') $('[data-do=next]').click()
    if (e.key === 'ArrowLeft') $('[data-do=prev]').click()
  }
})
async function boot() {
  try {
    toc = await fetch('book/toc.json').then((r) => r.json())
    render()
    index()
    window.addEventListener('hashchange', () => render())
  } catch (e) {
    console.error(e)
    $('#content').innerHTML =
      '<h1>Course failed to load</h1><p>Refresh with a connection, or open the <a href="POH-761-577.pdf">Piper manual</a>.</p>'
  }
}
boot()
