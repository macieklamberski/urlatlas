import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['mail-archive.com', 'www.mail-archive.com'] }

// A list is archived under its posting address, which holds an `@`, written so or as `%40`.
const listRegex = /^.*(?:@|%40).*$/i

const checks = { list: listRegex }

const feeds = [
  { key: 'list', main: '{scheme}://{host}/{list}/maillist.xml', format: 'rss' },
  { key: 'list', main: '{scheme}://{host}/{list}/maillist.rdf', format: 'rdf' },
] as const

const pages = [] as const

export const mailArchive = {
  hosts,
  feeds: defineFeedUrls('mail-archive', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
