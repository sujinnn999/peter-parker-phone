import { CHATS, CONTACTS, CALLS } from '../src/data/master.js'

const out = CHATS.map((c) => ({
  id: c.id,
  contact: c.contact,
  sections: c.sections.map((s) => ({
    era: s.era,
    label: s.label,
    groups: s.groups.map((g) => ({
      date: g.date,
      note: g.note,
      items: g.items.map((i) => ({
        kind: i.kind,
        from: i.from,
        t: i.t,
        en: i.en,
        ko: i.ko,
        text: i.text,
        call: i.call,
      })),
    })),
  })),
}))

console.log(JSON.stringify({ chats: out, contacts: CONTACTS, calls: CALLS }, null, 1))
