import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['deviantart.com', 'www.deviantart.com'] }

// A user's deviations serve the same items with or without the sort and meta terms, under
// `type=gallery`, without a type and as `gallery:{username}`. `q=journal:{username}` serves the
// site-wide Popular feed, as the tag and daily deviations feeds do, so those are claimed only.
const feeds = [
  // A folder feed serves the same items without a type. Its rows come first, since the
  // `gallery:{username}` row below takes a folder path too.
  {
    key: 'gallery',
    main: 'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:{username}/{folderId}',
    aliases: ['https://backend.deviantart.com/rss.xml?q=gallery:{username}/{folderId}'],
  },
  {
    key: 'deviations',
    main: 'https://backend.deviantart.com/rss.xml?type=deviation&q=by:{username} sort:time meta:all',
    aliases: [
      'https://backend.deviantart.com/rss.xml?type=deviation&q=by:{username}',
      'https://backend.deviantart.com/rss.xml?type=gallery&q=by:{username}',
      'https://backend.deviantart.com/rss.xml?q=by:{username}',
      'https://backend.deviantart.com/rss.xml?q=gallery:{username}',
    ],
  },
  {
    key: 'favorites',
    main: 'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:{username}',
  },
  {
    key: 'tag',
    main: 'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:{tag}',
  },
  {
    key: 'journal',
    main: 'https://backend.deviantart.com/rss.xml?type=journal&q=by:{username}',
  },
  {
    key: 'daily-deviations',
    main: 'https://backend.deviantart.com/rss.xml?q=special:dd',
    // Returns the same deviations as the main URL, in another order.
    aliases: ['https://backend.deviantart.com/rss.xml?type=deviation&q=special:dd'],
  },
] as const

const pages = [] as const

export const deviantart = {
  hosts,
  feeds: defineFeedUrls('deviantart', feeds),
  pages: defineUrls(pages),
} satisfies Platform
