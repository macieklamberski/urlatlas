import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

const hosts = { tenant: [getBrandDomainCheck(['over-blog', 'overblog']), 'over.blog'] }

const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss' }])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const overblogFeeds = defineFeedUrls('overblog', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const overblogPages = definePageUrls(pages, { hosts })

export const overblog = definePlatform({
  hosts,
  feeds: overblogFeeds,
  pages: overblogPages,
})
