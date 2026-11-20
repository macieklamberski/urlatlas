import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['cnblogs.com', 'www.cnblogs.com'] }

// A username carries no dot: a dotted segment such as skins.aspx is a file of the site.
const usernameRegex = /^[^.]+$/

const feeds = defineFeedUrls(
  'cnblogs',
  [
    {
      key: 'posts',
      main: 'https://www.cnblogs.com/{username}/rss',
      aliases: [
        // The posts feed answers 302 to this spelling, under the blog's numeric id.
        'https://feed.cnblogs.com/blog/u/{blogId}/rss',
      ],
    },
  ],
  {
    checks: { username: usernameRegex },
  },
)

export const cnblogs = {
  hosts,
  feeds,
} satisfies Platform
