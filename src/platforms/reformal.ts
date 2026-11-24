import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['reformal.ru', 'idea.informer.com'] }

// A project serves the same feed with an `ia` idea id in the query, which the table reads as an
// extra parameter.
const feeds = feedRows([{ key: 'feedback', main: '{scheme}://{host}/proj/rss' }])

const pages = pageRows([{ key: 'project', main: '{scheme}://{host}{/tail*}' }])

export const reformal = {
  hosts,
  feeds: defineFeedUrls('reformal', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
