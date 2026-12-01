import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance is known only by its markup, so its feeds are built on the page's origin and claimed
// on no host.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/users/{username}/feed.atom', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/users/{username}/feed.rss', format: 'rss' },
])

// The frontend serves the same profile at `/users/{username}`, `/@{username}` and `/{username}`,
// and preloads its config from the API under `/api/pleroma/`.
const pages = pageRows([
  { key: 'api', main: '{scheme}://{host}/api/pleroma{/tail*}' },
  { key: 'profile', main: '{scheme}://{host}/users/{username}{/tail*}' },
  { key: 'profile', main: '{scheme}://{host}/@{username}' },
  { key: 'profile', main: '{scheme}://{host}/{username}' },
])

export const pleromaFeeds = defineFeedUrls('pleroma', feeds)

export const pleromaPages = definePageUrls(pages)

export const pleroma = definePlatform({
  feeds: pleromaFeeds,
  pages: pleromaPages,
})
