import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['lichess.org'] }

const feeds = defineFeedUrls(
  'lichess',
  [
    {
      key: 'blog',
      main: 'https://lichess.org/@/{username}/blog.atom',
      aliases: ['https://lichess.org/blog.atom'],
    },
    // Removal candidate: a feed of one setting the reader picks.
    { key: 'community', main: 'https://lichess.org/blog/community.atom?lang={language}' },
    { key: 'community', main: 'https://lichess.org/blog/community.atom' },
  ],
  { checks: { language: isLocale } },
)

export const lichess = {
  hosts,
  feeds,
} satisfies Platform
