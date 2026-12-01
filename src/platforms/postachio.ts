import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['postach.io'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/feed.xml',
    aliases: ['{scheme}://{host}/feed'],
  },
])

const pages = pageRows([{ key: 'site', main: '{scheme}://{subdomain}.{domain}{/tail*}' }])

export const postachioFeeds = defineFeedUrls('postachio', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const postachioPages = definePageUrls(pages, { hosts })

export const postachio = definePlatform({
  hosts,
  feeds: postachioFeeds,
  pages: postachioPages,
})
