import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['plurk.com', 'www.plurk.com'] }

// The route words of the site, which name no user: /m is the mobile site, /p a post and /u a user.
const routeWords = ['m', 'p', 'u']

const isUsername = (value: string): boolean => {
  return !isAnyOf(value, routeWords)
}

const feeds = defineFeedUrls(
  'plurk',
  [
    { key: 'responses', main: 'https://www.plurk.com/p/{postId}.xml' },
    // A user page links this spelling, and the feed names the `/user/` one as its self link.
    {
      key: 'plurks',
      main: 'https://www.plurk.com/{username}.xml',
      aliases: ['https://www.plurk.com/user/{username}.xml'],
    },
  ],
  { checks: { username: isUsername } },
)

export const plurk = {
  hosts,
  feeds,
} satisfies Platform
