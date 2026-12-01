import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['zenfolio.com'] }

// The apex and a nested host such as cdn.zenfolio.com run Zenfolio itself.
const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

// A custom domain is known only by its markers, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'recent', main: '{scheme}://{host}/recent.rss', format: 'rss' },
  { key: 'recent', main: '{scheme}://{host}/recent.atom', format: 'atom' },
  { key: 'featured', main: '{scheme}://{host}/featured.rss', format: 'rss' },
  { key: 'featured', main: '{scheme}://{host}/featured.atom', format: 'atom' },
  { key: 'blog', main: '{scheme}://{host}/blog.rss', format: 'rss' },
  { key: 'blog', main: '{scheme}://{host}/blog.atom', format: 'atom' },
])

// Every site loads its stylesheet from cdn.zenfolio.com/zf/, on a custom domain too.
const pages = pageRows([
  { key: 'asset', main: '{scheme}://cdn.zenfolio.com/zf{/tail*}' },
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const zenfolioFeeds = defineFeedUrls('zenfolio', feeds, { hosts })

export const zenfolioPages = definePageUrls(pages, { hosts: pageHosts })

export const zenfolio = definePlatform({
  hosts,
  feeds: zenfolioFeeds,
  pages: zenfolioPages,
})
