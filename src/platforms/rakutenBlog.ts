import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['plaza.rakuten.co.jp'] }

// A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

// A blog page links its feed under `/rss/`, and the feed host serves the same feed at the blog's
// root too, so the table reads both paths.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://api.plaza.rakuten.ne.jp/{username}/rss/',
    aliases: ['https://api.plaza.rakuten.ne.jp/{username}/'],
  },
])

const pages = pageRows([{ key: 'blog', main: 'https://plaza.rakuten.co.jp/{username}{/tail*}' }])

export const rakutenBlogFeeds = defineFeedUrls('rakuten-blog', feeds, { checks })

export const rakutenBlogPages = definePageUrls(pages, { checks })

export const rakutenBlog = definePlatform({
  hosts,
  feeds: rakutenBlogFeeds,
  pages: rakutenBlogPages,
})
