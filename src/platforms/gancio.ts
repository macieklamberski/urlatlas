import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{host}{/base*}/feed/rss/tag/{tag}' },
  { key: 'place', main: '{scheme}://{host}{/base*}/feed/rss/place/{place}' },
  { key: 'collection', main: '{scheme}://{host}{/base*}/feed/rss/collection/{collection}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/feed/rss' },
])

// The default layout prints the `custom_css` stylesheet at the install's root, so its URL gives the
// root every page of the install is read under. A place page is `/place/{id}/{name}`.
const pages = pageRows([
  { key: 'stylesheet', main: '{scheme}://{host}{/base*}/custom_css' },
  { key: 'script', main: '{scheme}://{host}{/base*}/gancio-events.es.js' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{tag}{/tail*}' },
  { key: 'place', main: '{scheme}://{host}{/base*}/place/{place}{/tail*}' },
  { key: 'collection', main: '{scheme}://{host}{/base*}/collection/{collection}{/tail*}' },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const gancioFeeds = defineFeedUrls('gancio', feeds, { lenient: { trailingSlash: true } })

export const gancioPages = definePageUrls(pages)

export const gancio = definePlatform({
  feeds: gancioFeeds,
  pages: gancioPages,
})
