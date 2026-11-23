import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

// Webnode's country domains, with `webnode.page` and `webnode.cat`.
const hosts = { tenants: [getBrandDomainCheck('webnode')] }

// Webnode serves no feed for a slug outside printable ASCII on any spelling.
const asciiSlugRegex = /^[!-~]+$/

const checks = { section: asciiSlugRegex }

// A site on its own domain is known only by its marker, so its feeds are built here but not
// claimed. The site-wide row comes first, as it also fits the section row.
const feeds = feedRows([
  { key: 'articles', main: '{scheme}://{host}/rss/all.xml' },
  { key: 'section', main: '{scheme}://{host}/rss/{section}.xml' },
])

// The classic editor loads its client script from Webnode's CDN. A section feed is named after
// the page's last segment at any depth. Articles, e-shop products and article archives belong to
// the site, and their slugs can repeat a section's slug. `/rss/sitemap.xml` of the built-in
// `/sitemap/` page is the XML sitemap. A site on its own domain is read under its origin.
const pages = pageRows([
  { key: 'client', main: 'https://d11bh4d8fhuq47.cloudfront.net/_system/client/{*}' },
  { key: 'site', main: '{root}/archive/{*}' },
  { key: 'site', main: '{root}/news/{*}' },
  { key: 'site', main: '{root}/products/{*}' },
  { key: 'site', main: '{root}/sitemap/' },
  { key: 'section', main: '{root}/{parent*}/{section}/' },
  { key: 'section', main: '{root}/{section}/' },
  { key: 'site', main: '{root}/{*}' },
])

export const webnode = {
  hosts,
  feeds: defineFeedUrls('webnode', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
