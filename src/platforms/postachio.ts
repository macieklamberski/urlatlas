import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['postach.io'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/feed.xml',
    aliases: ['{scheme}://{host}/feed'],
  },
])

const pages = urlRows([{ key: 'site', main: '{scheme}://{subdomain}.{domain}{/tail*}' }])

export const postachio = definePlatform({
  hosts,
  feeds: defineFeedUrls('postachio', feeds, { hosts, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts }),
})
