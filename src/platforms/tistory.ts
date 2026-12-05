import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['tistory.com'] }

const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{host}/rss',
    aliases: ['{scheme}://{host}/feed', '{scheme}://{host}/index.xml'],
  },
])

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const tistory = definePlatform({
  hosts,
  feeds: defineFeedUrls('tistory', feeds, { hosts, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts }),
})
