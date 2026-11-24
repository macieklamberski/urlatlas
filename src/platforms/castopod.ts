import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

// An install runs on its own domain, under the root its stylesheet names, and is known only by its
// marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'podcast', main: '{root}/@{handle}/feed.xml' }])

// Every page under `/@{handle}` belongs to that podcast, and a remote actor's `@user@domain` has
// no feed here. Core prints the theme colors stylesheet in every page head, at the install's root.
const pages = pageRows([
  { key: 'podcast', main: '{root}/@{handle}{/tail*}', checks: { handle: wordRegex } },
  { key: 'colors', main: '{root}/themes/colors' },
])

export const castopod = {
  feeds: defineFeedUrls('castopod', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
