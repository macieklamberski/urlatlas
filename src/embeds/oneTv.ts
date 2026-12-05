import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// Channel One's player is `www.1tv.ru/embed/{id}:{type}`, and `t` sets where it starts. The type
// picks the id space, so the same number names another item under another type, and a key with no
// type plays nothing. Each legacy route names an id under one type: `newsvideo` the legacy news
// type `1`, `i_newsvideo` `17`, and `i_video` and `promoovideo` the legacy video type `15`.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.1tv.ru/embed/{id}:{type}{?t}',
  },
  {
    key: 'video',
    main: 'https://www.1tv.ru/embed/{id}:1{?t}',
    aliases: ['https://www.1tv.ru/newsvideo/{id}{?t}'],
  },
  {
    key: 'video',
    main: 'https://www.1tv.ru/embed/{id}:17{?t}',
    aliases: ['https://www.1tv.ru/i_newsvideo/{id}{?t}'],
  },
  {
    key: 'video',
    main: 'https://www.1tv.ru/embed/{id}:15{?t}',
    aliases: ['https://www.1tv.ru/i_video/{id}{?t}', 'https://www.1tv.ru/promoovideo/{id}{?t}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true },
}

export const oneTv = /* @__PURE__ */ defineTable(embeds, embedOptions)
