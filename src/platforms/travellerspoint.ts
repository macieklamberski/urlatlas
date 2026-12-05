import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['travellerspoint.com'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/atom.xml',
    aliases: ['{scheme}://{host}/rss.xml'],
  },
])

const pages = urlRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const travellerspoint = definePlatform({
  hosts,
  feeds: defineFeedUrls('travellerspoint', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
})
