import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A pod runs on its own domain and is known only by its marker, so its feed is built here but not
// claimed.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/public/{username}.atom' }])

// A profile sits under the pod's root. `/u/` reads the whole segment, which may hold a dot, and
// `/public/` and `/people/` drop a format suffix, as the feed `/public/alice.atom`. A `/people/`
// page names the profile by guid.
const pages = pageRows([
  { key: 'user', main: '{scheme}://{host}/u/{username}{/tail*}' },
  { key: 'public', main: '{scheme}://{host}/public/{username}.{format}{/tail*}' },
  { key: 'public', main: '{scheme}://{host}/public/{username}{/tail*}' },
  { key: 'people', main: '{scheme}://{host}/people/{username}.{format}{/tail*}' },
  { key: 'people', main: '{scheme}://{host}/people/{username}{/tail*}' },
])

export const diasporaFeeds = defineFeedUrls('diaspora', feeds)

export const diasporaPages = definePageUrls(pages)

export const diaspora = definePlatform({
  feeds: diasporaFeeds,
  pages: diasporaPages,
})
