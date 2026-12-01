import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['travellerspoint.com'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/atom.xml',
    aliases: ['{scheme}://{host}/rss.xml'],
  },
])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const travellerspointFeeds = defineFeedUrls('travellerspoint', feeds, { hosts })

export const travellerspointPages = definePageUrls(pages, { hosts })

export const travellerspoint = definePlatform({
  hosts,
  feeds: travellerspointFeeds,
  pages: travellerspointPages,
})
