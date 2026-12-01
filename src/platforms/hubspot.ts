import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// HubSpot's site hosts: hs-sites.com, a region suffix such as hs-sites-eu1.com, and hs-sitesqa.com.
const hosts = { tenant: [/^hs-sites(?:-[a-z]{2}\d|qa)?\.com$/] }

// A blog on a custom domain is known only by its marker, so its feeds are built under the blog root
// the page links, and claimed only for a blog at the root of HubSpot's own hosts. A podcast's feed
// is only claimed.
const feeds = feedRows([
  { key: 'author', main: '{scheme}://{host}{/base*}/author/{name}/rss.xml' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{name}/rss.xml' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/topic/{topic}/rss.xml' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/rss.xml' },
  { key: 'podcast', main: '{scheme}://{host}{/base*}/podcasts/{id}/rss.xml' },
])

// A listing sits behind the blog root, which a read takes as `base`. With no root given, the first
// segment names the blog, and with one given, every other page under it is the blog's.
const pages = pageRows([
  { key: 'author', main: '{scheme}://{host}{/base*}/author/{name}{/tail*}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{name}{/tail*}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/topic/{topic}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}/{blog}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const hubspotFeeds = defineFeedUrls('hubspot', feeds, { hosts })

export const hubspotPages = definePageUrls(pages, { hosts })

export const hubspot = definePlatform({
  hosts,
  feeds: hubspotFeeds,
  pages: hubspotPages,
})
