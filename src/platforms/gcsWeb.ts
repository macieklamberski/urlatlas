import { isSubdomainOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['gcs-web.com'] }

// A site on its own domain loads its assets from its own bucket under /sites/g/files.
const bucketRegex = /^knoqqb\d+$/i

// A site on its own domain is known only by its markup, so its feeds are built but not claimed.
// No page URL names a news category or an SEC filing group, so those feeds are claimed only. An
// `items` count stays under the feed it sizes, with its rows last, so a filter decides the key.
const feeds = feedRows([
  { key: 'news-releases', main: '{scheme}://{host}/rss/news-releases.xml' },
  {
    key: 'news-releases-category',
    main: '{scheme}://{host}/rss/news-releases.xml?category={category}',
  },
  { key: 'sec-filings', main: '{scheme}://{host}/rss/sec-filings.xml' },
  {
    key: 'sec-filings-group',
    main: '{scheme}://{host}/rss/sec-filings.xml?sub_group={group}',
  },
  { key: 'events', main: '{scheme}://{host}/rss/events.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'news-releases', main: '{scheme}://{host}/rss/news-releases.xml?items={items}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'sec-filings', main: '{scheme}://{host}/rss/sec-filings.xml?items={items}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'events', main: '{scheme}://{host}/rss/events.xml?items={items}' },
])

const isTenantHost = (host: string): boolean => {
  return isSubdomainOf(`https://${host}`, hosts.tenants)
}

// The apex and `www` are the vendor's own site.
const pages = pageRows([
  { key: 'site', main: '{scheme}://{host}{/tail*}', checks: { host: isTenantHost } },
  { key: 'platform', main: '{scheme}://gcs-web.com{/tail*}' },
  {
    key: 'asset',
    main: '{scheme}://{host}/sites/g/files/{bucket}{/tail*}',
    checks: { bucket: bucketRegex },
  },
])

export const gcsWeb = {
  hosts,
  feeds: defineFeedUrls('gcs-web', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
