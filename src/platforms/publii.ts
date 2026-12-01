import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A site of any domain is known only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}{/base*}/feed.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/feed.json', format: 'json' },
])

// A site links its media by absolute URL under its root, as
// `https://example.com/blog/media/posts/12/cover.jpg`.
const pages = pageRows([
  { key: 'media', main: '{scheme}://{host}{/base*}/media/website{/tail*}' },
  {
    key: 'media',
    main: '{scheme}://{host}{/base*}/media/posts/{postId}{/tail*}',
    checks: { postId: digitsRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const publiiFeeds = defineFeedUrls('publii', feeds, { lenient: { trailingSlash: true } })

export const publiiPages = definePageUrls(pages)

export const publii = definePlatform({
  feeds: publiiFeeds,
  pages: publiiPages,
})
