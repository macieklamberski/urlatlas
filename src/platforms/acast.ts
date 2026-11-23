import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = {
  exact: ['shows.acast.com', 'play.acast.com', 'embed.acast.com', 'player.acast.com'],
}

// feeds.acast.com serves a show by slug or by id. It stays out of `hosts`, where the first path
// segment would read as the slug.
const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feeds.acast.com/public/shows/{slug}',
    aliases: [
      // The legacy feed host answers 301 to the show's feed on feeds.acast.com, by its id.
      'https://rss.acast.com/{slug}',
    ],
  },
])

// play.acast.com answers 302 to shows.acast.com and keeps the slug behind /s/. player.acast.com
// answers 302 to embed.acast.com, whose embed code writes `/$/{slug}/{episode}`, so `$` is no slug.
const pages = pageRows([
  {
    key: 'show',
    main: 'https://play.acast.com/s/{slug}/{*}',
    aliases: ['https://play.acast.com/$/s/{slug}/{*}'],
  },
  {
    key: 'show',
    main: 'https://shows.acast.com/$/{slug}/{*}',
    aliases: ['https://embed.acast.com/$/{slug}/{*}', 'https://player.acast.com/$/{slug}/{*}'],
  },
  {
    key: 'show',
    main: 'https://shows.acast.com/{slug}/{*}',
    aliases: ['https://embed.acast.com/{slug}/{*}', 'https://player.acast.com/{slug}/{*}'],
    checks: { slug: /^[^$].*$/ },
  },
])

export const acast = {
  hosts,
  feeds: defineFeedUrls('acast', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
