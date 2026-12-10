import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['canalblog.com'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    // The old file name, which redirects to `/rss`.
    aliases: ['{scheme}://{host}/rss.xml'],
  },
])

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const canalblog = definePlatform({
  hosts,
  feeds: defineFeedUrls('canalblog', feeds, {
    hosts,
    lenient: { tenantWww: true, trailingSlash: true },
  }),
  pages: definePageUrls(pages, { hosts }),
})
