import { isLocale } from 'trousse'
import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// A podcast, episode, clip or playlist segment is free text, then a hyphen and the item's
// 11-character short id, which can hold a hyphen of its own. The server reads only the short id.
const shortIdSlugRegex = /^.*-[^/]{11}$/

const checks = {
  locale: isLocale,
  episodeId: hexRegex,
  episode: shortIdSlugRegex,
  podcast: shortIdSlugRegex,
  clip: shortIdSlugRegex,
  playlist: shortIdSlugRegex,
}

// The apex answers 301 onto www. A locale in front of the route names the same player. The episode
// player starts at `t`, in seconds. The hex episode route answers 301 to the slugged player, which
// no offline map reaches, so it is its own main URL. `clips` answers 301 to `podcast-clips`. A
// playlist player lists its `podcasts` or its `episodes`.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://www.listennotes.com/embedded/e/{episodeId}/{?t}',
    aliases: ['https://www.listennotes.com/{locale}/embedded/e/{episodeId}/{?t}'],
  },
  {
    key: 'episode',
    main: 'https://www.listennotes.com/podcasts/{podcastSlug}/{episode}/embed/{?t}',
    aliases: ['https://www.listennotes.com/{locale}/podcasts/{podcastSlug}/{episode}/embed/{?t}'],
  },
  {
    key: 'podcast',
    main: 'https://www.listennotes.com/podcasts/{podcast}/embed/',
    aliases: ['https://www.listennotes.com/{locale}/podcasts/{podcast}/embed/'],
  },
  {
    key: 'clip',
    main: 'https://www.listennotes.com/podcast-clips/{clip}/embed/',
    aliases: [
      'https://www.listennotes.com/{locale}/podcast-clips/{clip}/embed/',
      'https://www.listennotes.com/clips/{clip}/embed/',
      'https://www.listennotes.com/{locale}/clips/{clip}/embed/',
    ],
  },
  {
    key: 'playlist',
    main: 'https://www.listennotes.com/listen/{playlist}/{list}/embed/',
    aliases: ['https://www.listennotes.com/{locale}/listen/{playlist}/{list}/embed/'],
  },
])

// A player keeps no parameter its rows do not name, and no fragment, as the `#?secret=` a WordPress
// oEmbed frame carries.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const listennotes = /* @__PURE__ */ defineTable(embeds, embedOptions)
