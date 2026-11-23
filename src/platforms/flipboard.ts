import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['flipboard.com', 'www.flipboard.com'] }

// The tabs of a profile. Flipboard serves the profile's own feed under each, so none names a
// magazine.
const profileSubpaths = ['followers', 'following', 'magazines']

const feeds = [
  {
    key: 'profile',
    main: 'https://flipboard.com/@{username}.rss',
    aliases: profileSubpaths.map((subpath) => `https://flipboard.com/@{username}/${subpath}.rss`),
  },
  { key: 'magazine', main: 'https://flipboard.com/@{username}/{magazine}.rss' },
  { key: 'topic', main: 'https://flipboard.com/topic/{topic}.rss' },
] as const

// A third segment is an article flipped into a magazine, which has no feed and no row.
const pages = [
  { key: 'topic', main: 'https://flipboard.com/topic/{topic}' },
  {
    key: 'profile',
    main: 'https://flipboard.com/@{username}',
    aliases: profileSubpaths.map((subpath) => `https://flipboard.com/@{username}/${subpath}`),
  },
  { key: 'magazine', main: 'https://flipboard.com/@{username}/{magazine}' },
] as const

export const flipboard = {
  hosts,
  feeds: defineFeedUrls('flipboard', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
