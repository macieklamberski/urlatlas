import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['plurk.com', 'www.plurk.com'] }

// The route words of the site, which name no user: /m is the mobile site, /p a post and /u a user.
const routeWords = ['m', 'p', 'u']

const isUsername = (value: string): boolean => {
  return !isAnyOf(value, routeWords)
}

const checks = { username: isUsername }

const feeds = [
  { key: 'responses', main: 'https://www.plurk.com/p/{postId}.xml' },
  // A user page links this spelling, and the feed names the `/user/` one as its self link.
  {
    key: 'plurks',
    main: 'https://www.plurk.com/{username}.xml',
    aliases: ['https://www.plurk.com/user/{username}.xml'],
  },
] as const

const pages = [] as const

export const plurk = {
  hosts,
  feeds: defineFeedUrls('plurk', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
