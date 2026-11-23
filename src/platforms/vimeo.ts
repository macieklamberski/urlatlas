import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['vimeo.com', 'www.vimeo.com'] }

// A first path segment of digits is a video id, never a username.
const isUsername = (value: string): boolean => {
  return !digitsRegex.test(value)
}

const checks = { albumId: digitsRegex, username: isUsername }

// An album id is digits.
const feeds = feedRows([
  { key: 'channel', main: 'https://vimeo.com/channels/{channel}/videos/rss' },
  { key: 'group', main: 'https://vimeo.com/groups/{group}/videos/rss' },
  { key: 'album', main: 'https://vimeo.com/album/{albumId}/rss' },
  { key: 'likes', main: 'https://vimeo.com/{username}/likes/rss' },
  {
    key: 'videos',
    main: 'https://vimeo.com/{username}/videos/rss',
    aliases: ['https://vimeo.com/{username}/videos/all/rss'],
  },
])

const pages = pageRows([])

export const vimeo = {
  hosts,
  feeds: defineFeedUrls('vimeo', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
