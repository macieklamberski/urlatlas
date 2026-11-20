import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['promodj.com', 'www.promodj.com'] }

const feeds = [
  {
    key: 'podcast',
    main: 'https://promodj.com/{username}/podcast.xml',
    aliases: ['https://promodj.com/{username}/podcast_alt.xml'],
  },
  { key: 'content', main: 'https://promodj.com/{username}/rss.xml' },
  { key: 'blog', main: 'https://promodj.com/{username}/blog.xml' },
  { key: 'favorites', main: 'https://promodj.com/{username}/bookmarks.xml' },
  { key: 'events', main: 'https://promodj.com/{username}/avisha.xml' },
] as const

const pages = [{ key: 'profile', main: 'https://promodj.com/{username}/{*}' }] as const

export const promodj = {
  hosts,
  feeds: defineFeedUrls('promodj', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
