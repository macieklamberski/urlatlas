import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['plaza.rakuten.co.jp'] }

// A blog page links its feed under `/rss/`, and the feed host serves the same feed at the blog's
// root too, so the table reads both paths.
const feeds = defineFeedUrls(
  'rakuten-blog',
  [
    {
      key: 'posts',
      main: 'https://api.plaza.rakuten.ne.jp/{username}/rss/',
      aliases: ['https://api.plaza.rakuten.ne.jp/{username}/'],
    },
  ],
  // A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
  { checks: { username: dotlessRegex } },
)

export const rakutenBlog = {
  hosts,
  feeds,
} satisfies Platform
