import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance of any domain is known only by its marker, so its feed is built here but not
// claimed. The base holds the folder the instance is mounted under.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}{/base*}/{user}.rss' }])

// An instance is mounted under any path. A user page is the last segment, a post sits under it at
// `/p/{id}` and a month of history at `/h/{month}.html`.
const pages = pageRows([
  { key: 'post', main: '{scheme}://{host}{/base*}/{user}/p/{postId}' },
  { key: 'history', main: '{scheme}://{host}{/base*}/{user}/h/{month}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{user}' },
])

export const snacFeeds = defineFeedUrls('snac', feeds)

export const snacPages = definePageUrls(pages)

export const snac = definePlatform({
  feeds: snacFeeds,
  pages: snacPages,
})
