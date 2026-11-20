import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// lore.kernel.org answers a page request from a browser user agent with an Anubis challenge, and
// from curl with 403, while its feeds still answer.
const hosts = { exact: ['lore.kernel.org'] }

// A file at the root, such as the list of inboxes, is no inbox.
const fileRegex = /\.(?:html?|txt|json|xml|ico)$/i

const checks = { inbox: (value: string) => !fileRegex.test(value) }

const feeds = [
  { key: 'messages', main: 'https://lore.kernel.org/{inbox}/new.atom' },
  { key: 'thread', main: 'https://lore.kernel.org/{inbox}/{messageId}/t.atom' },
  // An inbox can sit at any depth below its host, so its feeds are built under the inbox URL as
  // the root. A self-hosted inbox has nothing in its URL that names the software, so these are
  // not claimed.
  { key: 'messages', main: '{root}/new.atom', isBuildOnly: true },
  { key: 'thread', main: '{root}/{messageId}/t.atom', isBuildOnly: true },
] as const

const pages = [] as const

export const publicInbox = {
  hosts,
  feeds: defineFeedUrls('public-inbox', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
