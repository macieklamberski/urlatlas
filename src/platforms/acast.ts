import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = {
  exact: ['shows.acast.com', 'play.acast.com', 'embed.acast.com', 'player.acast.com'],
}

// feeds.acast.com serves a show by slug or by id. It stays out of `hosts`, where the first path
// segment would read as the slug.
const feeds = defineFeedUrls('acast', [
  {
    key: 'podcast',
    main: 'https://feeds.acast.com/public/shows/{slug}',
    aliases: [
      // The legacy feed host answers 301 to the show's feed on feeds.acast.com, by its id.
      'https://rss.acast.com/{slug}',
    ],
  },
])

export const acast = {
  hosts,
  feeds,
} satisfies Platform
