import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['pressroom.prlog.org'] }

const feeds = [
  { key: 'press-releases', main: 'https://pressroom.prlog.org/{pressroomId}/latest.xml' },
] as const

const pages = [{ key: 'pressroom', main: 'https://pressroom.prlog.org/{pressroomId}/{*}' }] as const

export const prlog = {
  hosts,
  feeds: defineFeedUrls('prlog', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
