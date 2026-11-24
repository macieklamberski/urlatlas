import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['podcast.ausha.co', 'smartlink.ausha.co'] }

const feeds = feedRows([{ key: 'podcast', main: 'https://feed.ausha.co/{feedId}' }])

// A show's page and its episodes sit under the show's slug.
const pages = pageRows([{ key: 'show', main: '{scheme}://{host}/{show}{/tail*}' }])

export const ausha = {
  hosts,
  feeds: defineFeedUrls('ausha', feeds),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
