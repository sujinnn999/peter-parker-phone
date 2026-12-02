const w = await import('../src/data/world.js')
const t = await import('../src/data/translations.js')
const m = await import('../src/data/master.js')

const bad = []
const ko = /[\uAC00-\uD7A3]/

for (const era of ['2016', '2024', '2030']) {
  for (const n of w.NOTES[era]) {
    if (!t.NOTES_KO[n.id]) bad.push('notes-ko missing ' + n.id)
    if (ko.test(n.body)) bad.push('note body still korean ' + n.id)
    if (ko.test(n.title)) bad.push('note title still korean ' + n.id)
  }
  for (const e of w.CALENDARS[era].events) {
    if (!e.titleKo || !e.descKo) bad.push('cal ko missing ' + era + ' ' + e.title)
    if (ko.test(e.title) || ko.test(e.desc)) bad.push('cal still korean ' + era + ' ' + e.title)
  }
  if (ko.test(w.CALENDARS[era].monthLabel)) bad.push('month label korean ' + era)
  const ts = w.CALENDARS[era].timeslip
  if (ts) {
    if (!ts.titleKo || !ts.subKo || !ts.detailKo) bad.push('timeslip ko missing ' + era)
    if (ko.test(ts.title) || ko.test(ts.sub) || ko.test(ts.detail)) bad.push('timeslip korean ' + era)
  }
  for (const p of w.PHOTOS[era]) {
    if (!p.titleKo || !p.captionKo) bad.push('photo ko missing ' + p.id)
    if (ko.test(p.title) || ko.test(p.caption)) bad.push('photo still korean ' + p.id)
  }
  for (const pin of w.MAPS[era].pins) {
    if (!pin.subKo || !pin.descKo) bad.push('map ko missing ' + era + ' ' + pin.id)
    if (ko.test(pin.sub) || ko.test(pin.desc)) bad.push('map still korean ' + era + ' ' + pin.id)
  }
  for (const track of w.MUSIC[era].tracks) {
    if (track.note && ko.test(track.note)) bad.push('music note korean ' + track.id)
    if (track.note && !track.noteKo) bad.push('music note ko missing ' + track.id)
  }
  if (ko.test(w.MUSIC[era].playlist)) bad.push('playlist korean ' + era)
  for (const v of w.VIDEOS[era]) if (ko.test(v.title) || ko.test(v.desc)) bad.push('video korean ' + v.id)
}
for (const c of m.CALLS) {
  if (!c.noteEn) bad.push('call noteEn missing ' + c.id)
  else if (ko.test(c.noteEn)) bad.push('call noteEn korean ' + c.id)
}
for (const l of w.DISPATCH.alert.lines) if (ko.test(l)) bad.push('dispatch alert korean ' + l)
for (const l of w.DISPATCH.alert.linesKo) if (!ko.test(l)) bad.push('dispatch linesKo not korean ' + l)
for (const s of w.DISPATCH.scanner) if (ko.test(s.text) || !s.textKo) bad.push('dispatch scanner ' + s.t)
for (const tg of w.TRACKER.targets) if (ko.test(tg.label) || !tg.labelKo) bad.push('tracker target ' + tg.id)
for (const l of w.TRACKER.ticker) if (ko.test(l)) bad.push('ticker korean ' + l)
for (const l of w.TRACKER.tickerKo) if (!ko.test(l)) bad.push('tickerKo not korean ' + l)

const labels = new Set()
for (const chat of m.CHATS) {
  for (const s of chat.sections) {
    labels.add(s.label)
    for (const g of s.groups) if (g.note) labels.add(g.note)
  }
}
for (const l of labels) if (!t.CHAT_EN[l]) bad.push('CHAT_EN missing: ' + l)

console.log(bad.length ? bad.join('\n') : 'ALL DATA CHECKS PASS')
console.log('notes:', Object.keys(t.NOTES_KO).length, '/ chat labels:', labels.size, '/ calls:', m.CALLS.length)
