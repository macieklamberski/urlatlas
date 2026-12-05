import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

// An instance is known only by its markup, so its feeds are built on the page's origin and claimed
// on no host.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/users/{username}.atom' }])

// A profile sits at `/{username}` and at `/users/{username}`, with or without a trailing slash.
const pages = urlRows([
  { key: 'user', main: '{scheme}://{host}/users/{username}' },
  { key: 'user', main: '{scheme}://{host}/{username}' },
])

export const pixelfed = definePlatform({
  feeds: defineFeedUrls('pixelfed', feeds),
  pages: definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } }),
})
