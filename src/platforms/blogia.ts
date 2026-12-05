import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['blogia.com'] }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed.xml' },
  { key: 'comments', main: '{scheme}://{host}/comentarios.xml' },
])

const pages = urlRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const blogia = definePlatform({
  hosts,
  feeds: defineFeedUrls('blogia', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
})
