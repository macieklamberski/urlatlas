import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['blog.csdn.net'] }

// blog.csdn.net serves the feed of rss.csdn.net under the same path, and redirects `rss/list`
// to it.
const feeds = feedRows([
  {
    key: 'blog',
    main: 'https://rss.csdn.net/{username}/rss/map',
    aliases: [
      'https://blog.csdn.net/{username}/rss/map',
      'https://blog.csdn.net/{username}/rss/list',
    ],
  },
])

const pages = pageRows([{ key: 'blog', main: 'https://blog.csdn.net/{username}{/tail*}' }])

export const csdnFeeds = defineFeedUrls('csdn', feeds, { lenient: { trailingSlash: true } })

export const csdnPages = definePageUrls(pages)

export const csdn = definePlatform({
  hosts,
  feeds: csdnFeeds,
  pages: csdnPages,
})
