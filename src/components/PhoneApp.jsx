import React, { useMemo, useState } from 'react'
import { Phone, PhoneMissed, PhoneIncoming, Mic, Radio, Delete, ChevronRight, User } from 'lucide-react'
import { AppHeader, StatusBar } from './Chrome'
import { Avatar } from './Art'
import { CALLS, CONTACTS, callsFor, contactsFor, clockNow } from '../data/master'
import { T, dateLabel, fmtDuration } from './theme'
import { useLang, LangToggle } from './Lang'

const KIND_ICON = {
  missed: PhoneMissed,
  voicemail: Mic,
  incoming: PhoneIncoming,
  radio: Radio,
  outgoing: Phone,
}

export default function PhoneApp({ era, onCall, onBack }) {
  const theme = T[era]
  const { lang } = useLang()
  const L = (en, ko) => (lang === 'ko' ? ko : en)
  const is16 = era === '2016'
  const is30 = era === '2030'
  const [tab, setTab] = useState('recent')
  const [selected, setSelected] = useState(null)
  const [num, setNum] = useState('')
  const [toast, setToast] = useState('')

  const calls = useMemo(() => {
    const list = callsFor(era).slice()
    return list.sort((a, b) => (`${b.date} ${b.time}` > `${a.date} ${a.time}` ? 1 : -1))
  }, [era])

  const openCall = (c) => {
    if (c.kind === 'missed') onCall(c.id, 'missed')
    else if (c.kind === 'voicemail') onCall(c.id, 'play')
    else if (c.kind === 'incoming') onCall(c.id, 'play')
    else onCall(c.id, 'play')
  }

  const dial = (k) => {
    if (k === 'del') setNum((n) => n.slice(0, -1))
    else if (num.length < 12) setNum((n) => n + k)
  }

  const randomOf = (arr) => arr[Math.floor(Math.random() * arr.length)]

  /* Tap a contact to dial: a short Calling… screen, then one of their real
     recordings. Happy only picks up one time in six and texts otherwise. */
  const startContactCall = (ct) => {
    const withAudio = CALLS.filter((c) => c.person === ct.id && c.audio && c.date.startsWith(era))
    const anyAudio = CALLS.filter((c) => c.person === ct.id && c.audio)
    const withCues = callsFor(era).filter((c) => c.person === ct.id && !c.audio && (c.cues || []).length)
    const baseDate = era === '2030' ? '2030-06-25' : era === '2024' ? '2024-06-17' : '2016-09-09'

    if (ct.id === 'happy') {
      if (anyAudio.length && Math.random() < 1 / 6) {
        return onCall({ ...randomOf(anyAudio), id: `contact-${ct.id}-${Date.now()}`, autoAnswer: true }, 'outgoing')
      }
      return onCall(
        {
          id: `happy-declined-${Date.now()}`,
          person: 'happy',
          kind: 'outgoing',
          date: baseDate,
          time: clockNow(),
          duration: 0,
          note: '업무 중',
          noteEn: 'At work',
          cues: [],
          noAnswer: true,
          smsOnMiss: true,
        },
        'outgoing',
      )
    }

    const pick = withAudio.length ? randomOf(withAudio) : anyAudio.length ? randomOf(anyAudio) : withCues.length ? randomOf(withCues) : null
    if (pick) return onCall({ ...pick, id: `contact-${ct.id}-${Date.now()}`, autoAnswer: true }, 'outgoing')

    /* nobody on this number has a recording — ring out cleanly */
    return onCall(
      {
        id: `contact-${ct.id}-${Date.now()}`,
        person: ct.id,
        kind: 'outgoing',
        date: baseDate,
        time: clockNow(),
        duration: 0,
        note: '응답 없음',
        noteEn: 'No answer',
        cues: [],
        noAnswer: true,
      },
      'outgoing',
    )
  }

  /* the keypad dials a real call: a saved number rings its contact, anything
     else rings out through the same Calling screen and then goes unanswered */
  const callNumber = () => {
    if (!num) return
    const hit = contactsFor(era).find((c) => c.phone.replace(/\D/g, '').endsWith(num.slice(-4)) && num.length >= 4)
    if (hit) return startContactCall(hit)
    const baseDate = era === '2030' ? '2030-06-25' : era === '2024' ? '2024-06-17' : '2016-09-09'
    return onCall(
      {
        id: `dialed-${Date.now()}`,
        person: `dialed-${num}`,
        dialName: num,
        phone: num,
        kind: 'outgoing',
        date: baseDate,
        time: clockNow(),
        duration: 0,
        note: '연결되지 않음',
        noteEn: 'No answer',
        cues: [],
        noAnswer: true,
      },
      'outgoing',
    )
  }

  const filtered = selected ? calls.filter((c) => c.person === selected) : calls
  const selContact = selected ? CONTACTS[selected] : null

  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: is16 ? '#dfe4ea' : is30 ? theme.bg : '#f7f7fa', color: theme.ink, fontFamily: theme.font }}>
      <StatusBar era={era} />
      {selContact ? (
        <AppHeader era={era} title={selContact.name} sub={selContact.phone} onBack={() => setSelected(null)} right={<LangToggle era={era} />} />
      ) : (
        <AppHeader era={era} title={L('Phone', '전화')} sub={is16 ? 'Phone' : undefined} onBack={onBack} right={<LangToggle era={era} />} />
      )}

      {!selContact && (
        <div className="flex shrink-0 items-center gap-1 px-3 pb-2 pt-1">
          {[
            { k: 'recent', l: L('Recents', '최근 통화') },
            { k: 'contacts', l: L('Contacts', '연락처') },
            { k: 'keypad', l: L('Keypad', '키패드') },
          ].map((t) => (
            <button
              key={t.k}
              type="button"
              onClick={() => setTab(t.k)}
              className="tap flex-1 rounded-md py-1.5 text-[10px] font-semibold transition-colors"
              style={{
                background: tab === t.k ? (is16 ? 'linear-gradient(180deg,#fff,#cfd8e2)' : is30 ? 'rgba(90,169,255,0.16)' : '#fff') : 'transparent',
                border: tab === t.k ? (is16 ? '1px solid #97a4b2' : is30 ? '1px solid rgba(90,169,255,0.35)' : '0.5px solid #dcdce2') : '1px solid transparent',
                color: tab === t.k ? (is30 ? '#cfe0ff' : is16 ? '#243447' : '#0a0a0a') : is30 ? '#8b93a1' : '#7a828c',
              }}
            >
              {t.l}
            </button>
          ))}
        </div>
      )}

      <div className="relative flex-1 overflow-y-auto thin-scroll">
        {tab === 'recent' && !calls.length && (
          <div className="flex flex-col items-center justify-center px-8 py-16 text-center">
            <div className="text-[11px] opacity-55">{L('No call history', '통화 기록이 없습니다')}</div>
            <div className="mt-1 text-[9px] leading-relaxed opacity-35">{L('Only kept in the 2016 archive.', '2016년 기기의 아카이브에만 남아 있어요.')}</div>
          </div>
        )}
        {tab === 'recent' && (
          <div className="px-2 pb-4">
            {is16 && <div className="px-1 pb-1 text-[8px] tracking-[0.16em] text-[#8b939d]">ALL CALLS · MASTER ARCHIVE {calls.length}</div>}
            {era === '2024' && (
              <div className="mx-1 mb-2 rounded-md px-2.5 py-2 text-[8.5px] leading-relaxed" style={{ background: '#eef3fa', color: '#4a5f78', border: '0.5px solid #d6e0ec' }}>
                <b>{L('iCloud restore complete', 'iCloud 복원 완료')}</b> · {L('13 call records recovered from the 2016 phone.', '2016년 기기의 통화 기록 13건을 복원했습니다.')}
              </div>
            )}
            {filtered.map((c) => {
              const ct = CONTACTS[c.person]
              const Icon = KIND_ICON[c.kind] || Phone
              const missed = c.kind === 'missed'
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => openCall(c)}
                  className="tap flex w-full items-center gap-2 rounded-md px-2 py-2 text-left"
                  style={{ borderBottom: is16 ? '1px solid #c4ccd5' : is30 ? '1px solid rgba(255,255,255,0.07)' : '0.5px solid #e3e3e8' }}
                >
                  <span className="relative shrink-0">
                    <Avatar contact={ct} size={32} era={era} />
                    <span
                      className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full"
                      style={{
                        background: missed ? '#e0384a' : is30 ? '#3d8bfd' : '#3a5a80',
                        color: '#fff',
                        border: is16 ? '1px solid #f2f4f7' : '1.5px solid #fff',
                      }}
                    >
                      <Icon size={8} />
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-1.5">
                      <span className="text-[11.5px] font-semibold" style={{ color: missed ? (is30 ? '#ff8aa8' : '#c8102e') : undefined }}>{ct.name}</span>
                      <span className="text-[8px] opacity-45">{c.kind === 'voicemail' ? L('Voicemail', '음성사서함') : c.kind === 'radio' ? L('Radio', '무전') : c.kind === 'missed' ? L('Missed', '부재중') : L('Incoming', '수신')}</span>
                    </span>
                    <span className="block truncate text-[11px] leading-relaxed opacity-65">{L(c.noteEn || c.note, c.note)}</span>
                  </span>
                  <span className="shrink-0 text-right text-[8px] opacity-50">
                    <span className="block">{dateLabel(c.date, false, lang)}</span>
                    <span className="block">{c.time}{c.duration ? ` · ${fmtDuration(c.duration)}` : ''}</span>
                  </span>
                  <ChevronRight size={12} className="shrink-0 opacity-30" />
                </button>
              )
            })}
            {!filtered.length && <div className="px-4 py-12 text-center text-[10px] opacity-50">{L('No calls.', '통화 기록이 없습니다.')}</div>}
            {is30 && (
              <div className="mx-2 mt-4 rounded-md border px-3 py-2 text-[8.5px] leading-relaxed" style={{ borderColor: 'rgba(90,169,255,0.18)', color: '#8b93a1', background: 'rgba(90,169,255,0.03)' }}>
                {L('Only the 12th Precinct channel is active. There is no personal call history.', '12관할 연계 채널만 활성화되어 있습니다. 개인 통화 기록은 존재하지 않습니다.')}
              </div>
            )}
          </div>
        )}

        {tab === 'contacts' && (
          <div className="px-2 pb-4">
            {contactsFor(era).map((ct) => (
              <button
                key={ct.id}
                type="button"
                onClick={() => startContactCall(ct)}
                className="tap flex w-full items-center gap-2.5 px-2 py-2 text-left"
                style={{ borderBottom: is16 ? '1px solid #c4ccd5' : is30 ? '1px solid rgba(255,255,255,0.07)' : '0.5px solid #e3e3e8' }}
              >
                <Avatar contact={ct} size={34} era={era} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[11.5px] font-semibold">{ct.full}</span>
                  <span className="block text-[8.5px] opacity-55">{ct.phone} · {ct.role}</span>
                </span>
                <span className="grid h-7 w-7 place-items-center rounded-full" style={{ background: is16 ? '#e8f0e9' : is30 ? 'rgba(61,139,253,0.14)' : '#e9f7ec', color: is16 ? '#2f7a3d' : '#2ea44f' }}>
                  <Phone size={13} />
                </span>
              </button>
            ))}
          </div>
        )}

        {tab === 'keypad' && (
          <div className="flex flex-col items-center px-4 pb-4">
            <div className="mb-2 mt-1 h-8 text-[22px] tracking-wider" style={{ minHeight: 32, color: is30 ? '#f2f4f8' : '#1a1a1a', fontFamily: is30 ? T['2030'].font : undefined }}>
              {num || <span className="text-[10px] opacity-40">{L('Enter a number', '번호 입력')}</span>}
            </div>
            <div className="grid w-full max-w-[240px] grid-cols-3 gap-2">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => dial(k)}
                  className="tap grid h-11 place-items-center rounded-full text-[17px] active:scale-95"
                  style={{ background: is16 ? 'linear-gradient(180deg,#fff,#dbe2ea)' : is30 ? 'rgba(90,169,255,0.05)' : '#fff', border: is16 ? '1px solid #a9b4c0' : is30 ? '1px solid rgba(90,169,255,0.2)' : '0.5px solid #e0e0e5', color: is30 ? '#f2f4f8' : '#1a1a1a', boxShadow: is16 ? 'inset 0 1px 0 #fff' : 'none' }}
                >
                  {k}
                </button>
              ))}
            </div>
            <div className="mt-3 flex w-full max-w-[240px] items-center justify-between">
              <span className="w-12" />
              <button type="button" onClick={callNumber} className="tap grid h-11 w-11 place-items-center rounded-full" style={{ background: 'linear-gradient(180deg,#5ee27a,#1f9e3a)', color: '#fff', boxShadow: '0 6px 16px rgba(31,158,58,0.3)' }} aria-label={L('Call', '통화')}>
                <Phone size={18} />
              </button>
              <button type="button" onClick={() => dial('del')} className="tap grid h-9 w-9 place-items-center rounded-full opacity-60" aria-label={L('Delete', '지우기')}>
                <Delete size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {toast && (
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full px-3 py-1.5 text-[9px] text-white" style={{ background: 'rgba(10,10,14,0.85)' }}>
          {toast}
        </div>
      )}
    </div>
  )
}
