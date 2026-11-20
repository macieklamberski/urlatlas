import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['pressroom.prlog.org'] }

const feeds = feedRows([
  { key: 'press-releases', main: 'https://pressroom.prlog.org/{pressroomId}/latest.xml' },
])

const pages = pageRows([
  { key: 'pressroom', main: 'https://pressroom.prlog.org/{pressroomId}/{*}' },
])

export const prlog = {
  hosts,
  feeds: defineFeedUrls('prlog', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
