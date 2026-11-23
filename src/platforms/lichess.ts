import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['lichess.org'] }

const checks = { language: isLocale }

const feeds = feedRows([
  {
    key: 'blog',
    main: 'https://lichess.org/@/{username}/blog.atom',
    aliases: ['https://lichess.org/blog.atom'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'community', main: 'https://lichess.org/blog/community.atom?lang={language}' },
  { key: 'community', main: 'https://lichess.org/blog/community.atom' },
])

const pages = pageRows([])

export const lichess = {
  hosts,
  feeds: defineFeedUrls('lichess', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
