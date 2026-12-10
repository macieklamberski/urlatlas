import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

const hosts = { tenant: [getBrandDomainCheck(['over-blog', 'overblog']), 'over.blog'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    // The old file name, which redirects to `/rss`.
    aliases: ['{scheme}://{host}/rss-articles.xml'],
  },
])

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const overblog = definePlatform({
  hosts,
  feeds: defineFeedUrls('overblog', feeds, {
    hosts,
    lenient: { tenantWww: true, trailingSlash: true },
  }),
  pages: definePageUrls(pages, { hosts }),
})
