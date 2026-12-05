import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// A music item is one of the kinds Apple's player embeds, and its id is digits, or a playlist's
// `pl.` or a station's `ra.` id.
const kindRegex = /^(?:album|artist|music-video|playlist|song|station)$/i

const checks = { kind: kindRegex }

// The retired music tool names a music item and its locale as `country`. The music player answers
// the same page for any path, so its main URL keeps the path as written.
const embeds = pageRows([
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{locale}/{kind}/{name}/{itemId}{?i}',
    aliases: ['https://music.apple.com/{locale}/{kind}/{name}/{itemId}{?i}'],
  },
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{locale}/{kind}/{itemId}{?i}',
    aliases: [
      'https://music.apple.com/{locale}/{kind}/{itemId}{?i}',
      'https://tools.applemusic.com/embed/v1/{kind}/{itemId}?country={locale}',
    ],
  },
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{kind}/{name}/{itemId}{?i}',
    aliases: ['https://music.apple.com/{kind}/{name}/{itemId}{?i}'],
  },
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{kind}/{itemId}{?i}',
    aliases: [
      'https://music.apple.com/{kind}/{itemId}{?i}',
      'https://tools.applemusic.com/embed/v1/{kind}/{itemId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const appleMusic = /* @__PURE__ */ defineTable(embeds, embedOptions)
