import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A music item is one of the kinds Apple's player embeds, and its id is digits, or a playlist's
// `pl.` or a station's `ra.` id.
const musicKindRegex = /^(?:album|artist|music-video|playlist|song|station)$/i

const checks = { id: digitsRegex, episodeId: digitsRegex, kind: musicKindRegex }

// The podcast player answers 301 from a show's or an episode's page path, on the page host or the
// player host, to `/{locale}/podcast/{id}` or `/{locale}/episode/{episodeId}` on the player host.
// A path with no locale keeps none, and the player answers it with 301 to the `us` one. An episode
// is its page's `i` and keeps no show.
// The retired music tool names a music item and its locale as `country`. The music player answers
// the same page for any path, so its main URL keeps the path as written.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://embed.podcasts.apple.com/{locale}/episode/{episodeId}',
    aliases: [
      'https://embed.podcasts.apple.com/{locale}/podcast/{name}/id{id}?i={episodeId}',
      'https://embed.podcasts.apple.com/{locale}/podcast/id{id}?i={episodeId}',
      'https://podcasts.apple.com/{locale}/podcast/{name}/id{id}?i={episodeId}',
      'https://podcasts.apple.com/{locale}/podcast/id{id}?i={episodeId}',
      'https://podcasts.apple.com/{locale}/episode/{episodeId}',
    ],
  },
  {
    key: 'episode',
    main: 'https://embed.podcasts.apple.com/episode/{episodeId}',
    aliases: [
      'https://embed.podcasts.apple.com/podcast/{name}/id{id}?i={episodeId}',
      'https://embed.podcasts.apple.com/podcast/id{id}?i={episodeId}',
      'https://podcasts.apple.com/podcast/{name}/id{id}?i={episodeId}',
      'https://podcasts.apple.com/podcast/id{id}?i={episodeId}',
    ],
  },
  {
    key: 'podcast',
    main: 'https://embed.podcasts.apple.com/{locale}/podcast/{id}',
    aliases: [
      'https://embed.podcasts.apple.com/{locale}/podcast/{name}/id{id}',
      'https://embed.podcasts.apple.com/{locale}/podcast/id{id}',
      'https://podcasts.apple.com/{locale}/podcast/{name}/id{id}',
      'https://podcasts.apple.com/{locale}/podcast/id{id}',
      'https://podcasts.apple.com/{locale}/podcast/{id}',
    ],
  },
  {
    key: 'podcast',
    main: 'https://embed.podcasts.apple.com/podcast/{id}',
    aliases: [
      'https://embed.podcasts.apple.com/podcast/{name}/id{id}',
      'https://embed.podcasts.apple.com/podcast/id{id}',
      'https://podcasts.apple.com/podcast/{name}/id{id}',
      'https://podcasts.apple.com/podcast/id{id}',
    ],
  },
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

export const applePodcasts = /* @__PURE__ */ defineTable(embeds, embedOptions)
