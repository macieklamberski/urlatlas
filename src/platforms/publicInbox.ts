import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// lore.kernel.org answers a page request from a browser user agent with an Anubis challenge, and
// from curl with 403, while its feeds still answer.
const hosts = { exact: ['lore.kernel.org'] }

const feeds = feedRows([
  { key: 'messages', main: 'https://lore.kernel.org/{inbox}/new.atom' },
  { key: 'thread', main: 'https://lore.kernel.org/{inbox}/{messageId}/t.atom' },
  // An inbox can sit at any depth below its host, so its feeds are built with the inbox path as
  // the folder. A self-hosted inbox has nothing in its URL that names the software, so these are
  // not claimed.
  { key: 'messages', main: '{scheme}://{host}{/base*}/new.atom', isBuildOnly: true },
  { key: 'thread', main: '{scheme}://{host}{/base*}/{messageId}/t.atom', isBuildOnly: true },
])

const pages = pageRows([])

export const publicInbox = {
  hosts,
  feeds: defineFeedUrls('public-inbox', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
