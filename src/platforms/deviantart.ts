import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex, wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['deviantart.com', 'www.deviantart.com'] }

// A user's deviations serve the same items with or without the sort and meta terms, under
// `type=gallery`, without a type and as `gallery:{username}`. `q=journal:{username}` serves the
// site-wide Popular feed, as the tag and daily deviations feeds do, so those are claimed only.
const feeds = feedRows([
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
])

// A user is named in letters, digits, underscores and hyphens, so a dotted segment is a file of
// the site. The tag row reads /tag/favourites before the favourites row reads it as a user's.
const pages = pageRows([
  { key: 'dailyDeviations', main: 'https://www.deviantart.com/daily-deviations' },
  {
    key: 'tag',
    main: 'https://www.deviantart.com/tag/{tag}',
    aliases: ['https://www.deviantart.com/tag/{tag}/{*}'],
  },
  {
    key: 'favourites',
    main: 'https://www.deviantart.com/{username}/favourites',
    checks: { username: wordOrHyphenRegex },
  },
  {
    key: 'folder',
    main: 'https://www.deviantart.com/{username}/gallery/{folderId}/{*}',
    checks: { username: wordOrHyphenRegex, folderId: digitsRegex },
  },
  {
    key: 'journal',
    main: 'https://www.deviantart.com/{username}/journal/{*}',
    checks: { username: wordOrHyphenRegex },
  },
  {
    key: 'profile',
    main: 'https://www.deviantart.com/{username}/{*}',
    checks: { username: wordOrHyphenRegex },
  },
])

export const deviantart = {
  hosts,
  feeds: defineFeedUrls('deviantart', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
