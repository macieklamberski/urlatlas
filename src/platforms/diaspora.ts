import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A pod runs on its own domain and is known only by its marker, so its feed is built here but not
// claimed.
const feeds = feedRows([{ key: 'posts', main: '{root}/public/{username}.atom' }])

// A profile sits under the pod's root. `/u/` reads the whole segment, which may hold a dot, and
// `/public/` and `/people/` drop a format suffix, as the feed `/public/alice.atom`. A `/people/`
// page names the profile by guid.
const pages = pageRows([
  { key: 'user', main: '{root}/u/{username}/{*}' },
  { key: 'public', main: '{root}/public/{username}.{format}/{*}' },
  { key: 'public', main: '{root}/public/{username}/{*}' },
  { key: 'people', main: '{root}/people/{username}.{format}/{*}' },
  { key: 'people', main: '{root}/people/{username}/{*}' },
])

export const diaspora = {
  feeds: defineFeedUrls('diaspora', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
