import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['nethouse.ru', 'nethouse.me'] }

// `www` and a nested host of a platform domain are the platform's own. `www` in front of a site's
// label is that site.
const pageHosts = {
  exact: [/^(?:[a-z0-9-]+\.)+nethouse\.ru$/, /^(?:[a-z0-9-]+\.)+nethouse\.me$/],
  tenant: hosts.tenant,
}

const feeds = feedRows([
  { key: 'news', main: '{scheme}://{host}/posts/rss' },
  { key: 'articles', main: '{scheme}://{host}/articles/rss' },
])

const pages = pageRows([
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const nethouseFeeds = defineFeedUrls('nethouse', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const nethousePages = definePageUrls(pages, { hosts: pageHosts })

export const nethouse = definePlatform({
  hosts,
  feeds: nethouseFeeds,
  pages: nethousePages,
})
