import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['deviantart.com', 'www.deviantart.com'] }

// A user's deviations serve the same items with or without the sort and meta terms, under
// `type=gallery`, without a type and as `gallery:{username}`. `q=journal:{username}` serves the
// site-wide Popular feed, as the tag and daily deviations feeds do, so those are claimed only.
const feeds = definePlatformFeeds([
  // A folder feed serves the same items without a type. Its rows come first, since the
  // `gallery:{username}` row below takes a folder path too.
  {
    key: 'deviantart:gallery',
    main: 'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:{username}/{folderId}',
    aliases: ['https://backend.deviantart.com/rss.xml?q=gallery:{username}/{folderId}'],
  },
  {
    key: 'deviantart:deviations',
    main: 'https://backend.deviantart.com/rss.xml?type=deviation&q=by:{username} sort:time meta:all',
    aliases: [
      'https://backend.deviantart.com/rss.xml?type=deviation&q=by:{username}',
      'https://backend.deviantart.com/rss.xml?type=gallery&q=by:{username}',
      'https://backend.deviantart.com/rss.xml?q=by:{username}',
      'https://backend.deviantart.com/rss.xml?q=gallery:{username}',
    ],
  },
  {
    key: 'deviantart:favorites',
    main: 'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:{username}',
  },
  {
    key: 'deviantart:tag',
    main: 'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:{tag}',
  },
  {
    key: 'deviantart:journal',
    main: 'https://backend.deviantart.com/rss.xml?type=journal&q=by:{username}',
  },
  {
    key: 'deviantart:daily-deviations',
    main: 'https://backend.deviantart.com/rss.xml?q=special:dd',
  },
])

export const deviantart = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
