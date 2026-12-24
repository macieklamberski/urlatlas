import { isLocale } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { hexRegex } from '../../utils/urls.js'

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
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://www.listennotes.com/embedded/e/{episodeId}/{?t}',
    aliases: ['https://www.listennotes.com/{locale}/embedded/e/{episodeId}/{?t}'],
    page: { main: 'https://www.listennotes.com/e/{episodeId}/' },
  },
  {
    key: 'episode',
    main: 'https://www.listennotes.com/podcasts/{podcastSlug}/{episode}/embed/{?t}',
    aliases: ['https://www.listennotes.com/{locale}/podcasts/{podcastSlug}/{episode}/embed/{?t}'],
    page: { main: 'https://www.listennotes.com/podcasts/{podcastSlug}/{episode}/' },
  },
  {
    key: 'podcast',
    main: 'https://www.listennotes.com/podcasts/{podcast}/embed/',
    aliases: ['https://www.listennotes.com/{locale}/podcasts/{podcast}/embed/'],
    page: { main: 'https://www.listennotes.com/podcasts/{podcast}/' },
  },
  {
    key: 'clip',
    main: 'https://www.listennotes.com/podcast-clips/{clip}/embed/',
    aliases: [
      'https://www.listennotes.com/{locale}/podcast-clips/{clip}/embed/',
      'https://www.listennotes.com/clips/{clip}/embed/',
      'https://www.listennotes.com/{locale}/clips/{clip}/embed/',
    ],
    page: { main: 'https://www.listennotes.com/podcast-clips/{clip}/' },
  },
  {
    key: 'playlist',
    main: 'https://www.listennotes.com/listen/{playlist}/{list}/embed/',
    aliases: ['https://www.listennotes.com/{locale}/listen/{playlist}/{list}/embed/'],
    page: { main: 'https://www.listennotes.com/playlists/{playlist}/{list}/' },
  },
])

// An embed keeps no parameter its rows do not name, and no fragment, as the `#?secret=` a WordPress
// oEmbed frame carries.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const listennotes = defineEmbedUrls(embeds, embedOptions)
