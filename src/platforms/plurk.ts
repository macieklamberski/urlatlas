import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['plurk.com', 'www.plurk.com'] }

const feeds = defineFeedUrls('plurk', [
  { key: 'responses', main: 'https://www.plurk.com/p/{postId}.xml' },
  // A user page links this spelling, and the feed names the `/user/` one as its self link.
  {
    key: 'plurks',
    main: 'https://www.plurk.com/{username}.xml',
    aliases: ['https://www.plurk.com/user/{username}.xml'],
  },
])

export const plurk = {
  hosts,
  feeds,
} satisfies Platform
