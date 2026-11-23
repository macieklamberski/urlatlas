import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['podcast.ausha.co', 'smartlink.ausha.co'] }

const feeds = [{ key: 'podcast', main: 'https://feed.ausha.co/{feedId}' }] as const

// A show's page and its episodes sit under the show's slug.
const pages = [{ key: 'show', main: '{scheme}://{host}/{show}/{*}' }] as const

export const ausha = {
  hosts,
  feeds: defineFeedUrls('ausha', feeds),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
