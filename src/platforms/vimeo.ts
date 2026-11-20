import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['vimeo.com', 'www.vimeo.com'] }

// The routes of channels, groups and albums, which name no user: /channels/likes is a channel.
const siteRoutes = ['channels', 'groups', 'album', 'showcase']

// A first path segment of digits is a video id, never a username.
const isUsername = (value: string): boolean => {
  return !digitsRegex.test(value) && !isAnyOf(value, siteRoutes)
}

const checks = { albumId: digitsRegex, username: isUsername }

// An album id is digits.
const feeds = [
  { key: 'channel', main: 'https://vimeo.com/channels/{channel}/videos/rss' },
  { key: 'group', main: 'https://vimeo.com/groups/{group}/videos/rss' },
  { key: 'album', main: 'https://vimeo.com/album/{albumId}/rss' },
  { key: 'likes', main: 'https://vimeo.com/{username}/likes/rss' },
  {
    key: 'videos',
    main: 'https://vimeo.com/{username}/videos/rss',
    aliases: ['https://vimeo.com/{username}/videos/all/rss'],
  },
] as const

const pages = [] as const

export const vimeo = {
  hosts,
  feeds: defineFeedUrls('vimeo', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
