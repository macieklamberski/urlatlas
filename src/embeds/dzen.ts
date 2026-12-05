import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

// A video id is letters, digits, `_` and `-`, in the case it was issued in.
const checks = { id: wordOrHyphenRegex }

// The player reads `t` as the start position, and answers 301 from `www`. Its route word reads in
// any case. The old `zen.yandex.ru` host answers 302 to the same path on `dzen.ru`.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://dzen.ru/embed/{id}{?t}',
    aliases: ['https://zen.yandex.ru/embed/{id}{?t}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const dzen = /* @__PURE__ */ defineTable(embeds, embedOptions)
