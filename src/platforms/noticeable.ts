import { isHostOrSubdomainOf } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['noticeable.news'] }

const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

// A comma joins labels on a page, and `/{a},{b}.rss` answers 404.
const labelRegex = /^[^,]+$/

const checks = { label: labelRegex }

const isPlatformHost = (host: string): boolean => {
  return isHostOrSubdomainOf(`https://${host}`, hosts.tenant)
}

// A newspage serves its feeds on its own host, custom domains too. The `feed.*` rows read before
// the label rows, so a label named feed reads as the newspage feed.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed.rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/feed.atom', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
  { key: 'label', main: '{scheme}://{host}/{label}.rss', format: 'rss' },
  { key: 'label', main: '{scheme}://{host}/{label}.atom', format: 'atom' },
  { key: 'label', main: '{scheme}://{host}/{label}.json', format: 'json' },
])

// A newspage sits on a tenant host or on its own domain. Any other host of noticeable.news is the
// platform's own. A page combining labels, `/labels/{a},{b}`, has no feed of its own.
const pages = pageRows([
  { key: 'label', main: '{scheme}://{newspage}.{domain}/labels/{label}' },
  { key: 'newspage', main: '{scheme}://{newspage}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}', checks: { host: isPlatformHost } },
  { key: 'label', main: '{scheme}://{host}/labels/{label}' },
  { key: 'newspage', main: '{scheme}://{host}{/tail*}' },
])

export const noticeableFeeds = defineFeedUrls('noticeable', feeds, { hosts, checks })

export const noticeablePages = definePageUrls(pages, { hosts: pageHosts, checks })

export const noticeable = definePlatform({
  hosts,
  feeds: noticeableFeeds,
  pages: noticeablePages,
})
