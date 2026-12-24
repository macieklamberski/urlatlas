import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// A music item is one of the kinds Apple's player embeds, and its id is digits, or a playlist's
// `pl.` or a station's `ra.` id.
const kindRegex = /^(?:album|artist|music-video|playlist|song|station)$/i

const checks = { kind: kindRegex }

// The retired music tool names a music item and its locale as `country`. The music player answers
// the same page for any path, so its main URL keeps the path as written. `l` sets the language of
// the player and the page.
const embeds = embedRows([
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{locale}/{kind}/{name}/{itemId}{?i,l}',
    page: { main: 'https://music.apple.com/{locale}/{kind}/{name}/{itemId}{?i,l}' },
  },
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{locale}/{kind}/{itemId}{?i,l}',
    aliases: ['https://tools.applemusic.com/embed/v1/{kind}/{itemId}?country={locale}{&l}'],
    page: { main: 'https://music.apple.com/{locale}/{kind}/{itemId}{?i,l}' },
  },
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{kind}/{name}/{itemId}{?i,l}',
    page: { main: 'https://music.apple.com/{kind}/{name}/{itemId}{?i,l}' },
  },
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{kind}/{itemId}{?i,l}',
    aliases: ['https://tools.applemusic.com/embed/v1/{kind}/{itemId}{?l}'],
    page: { main: 'https://music.apple.com/{kind}/{itemId}{?i,l}' },
  },
  // The same rows without `l`, for a link that names two different ones.
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{locale}/{kind}/{name}/{itemId}{?i}',
    page: { main: 'https://music.apple.com/{locale}/{kind}/{name}/{itemId}{?i}' },
  },
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{locale}/{kind}/{itemId}{?i}',
    aliases: ['https://tools.applemusic.com/embed/v1/{kind}/{itemId}?country={locale}'],
    page: { main: 'https://music.apple.com/{locale}/{kind}/{itemId}{?i}' },
  },
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{kind}/{name}/{itemId}{?i}',
    page: { main: 'https://music.apple.com/{kind}/{name}/{itemId}{?i}' },
  },
  {
    key: 'music',
    main: 'https://embed.music.apple.com/{kind}/{itemId}{?i}',
    aliases: ['https://tools.applemusic.com/embed/v1/{kind}/{itemId}'],
    page: { main: 'https://music.apple.com/{kind}/{itemId}{?i}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const appleMusic = defineEmbedUrls(embeds, embedOptions)
