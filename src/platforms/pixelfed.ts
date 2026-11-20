import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// An instance is known only by its markup, so its feeds are built on the page's origin and claimed
// on no host.
const feeds = [{ key: 'posts', main: '{root}/users/{username}.atom' }] as const

const pages = [] as const

export const pixelfed = {
  feeds: defineFeedUrls('pixelfed', feeds),
  pages: defineUrls(pages),
} satisfies Platform
