/* Field rules shared by the guestbook and the community forms.
   The database enforces the same limits; this is so a visitor gets a clear
   sentence in their own language before a request is ever sent. */

export const LIMIT = { author: 30, title: 80, body: 1500, message: 500, comment: 500 }

const MSG = {
  author: {
    koEmpty: '닉네임을 적어 주세요.',
    enEmpty: 'Please add a nickname.',
    koLong: (m) => `닉네임은 ${m}자까지 쓸 수 있어요.`,
    enLong: (m) => `Nicknames can be up to ${m} characters.`,
  },
  title: {
    koEmpty: '제목을 적어 주세요.',
    enEmpty: 'Please add a title.',
    koLong: (m) => `제목은 ${m}자까지 쓸 수 있어요.`,
    enLong: (m) => `Titles can be up to ${m} characters.`,
  },
  body: {
    koEmpty: '내용을 적어 주세요.',
    enEmpty: 'Please write something.',
    koLong: (m) => `내용은 ${m}자까지 쓸 수 있어요.`,
    enLong: (m) => `Posts can be up to ${m} characters.`,
  },
  message: {
    koEmpty: '남길 한마디를 적어 주세요.',
    enEmpty: 'Please leave a note.',
    koLong: (m) => `한마디는 ${m}자까지 쓸 수 있어요.`,
    enLong: (m) => `Notes can be up to ${m} characters.`,
  },
  comment: {
    koEmpty: '댓글을 적어 주세요.',
    enEmpty: 'Please write a comment.',
    koLong: (m) => `댓글은 ${m}자까지 쓸 수 있어요.`,
    enLong: (m) => `Comments can be up to ${m} characters.`,
  },
}

export const trimText = (v) => String(v ?? '').replace(/\r\n/g, '\n').trim()

/** '' when the value is fine, otherwise one sentence to show under the field */
export function validate(value, field, lang) {
  const text = trimText(value)
  const max = LIMIT[field]
  const m = MSG[field]
  const ko = lang === 'ko'
  if (!text) return ko ? m.koEmpty : m.enEmpty
  if (text.length > max) return ko ? m.koLong(max) : m.enLong(max)
  return ''
}

/** count follows what is typed, not the trimmed length, so the number never jumps */
export const used = (v) => String(v ?? '').replace(/\r\n/g, '\n').length
