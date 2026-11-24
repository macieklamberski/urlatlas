import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['mail-archive.com', 'www.mail-archive.com'] }

// A list is archived under its posting address, which holds an `@`, written so or as `%40`.
const listRegex = /^.*(?:@|%40).*$/i

const feedChecks = { list: listRegex }
const pageChecks = feedChecks

const feeds = feedRows([
  { key: 'list', main: '{scheme}://{host}/{list}/maillist.xml', format: 'rss' },
  { key: 'list', main: '{scheme}://{host}/{list}/maillist.rdf', format: 'rdf' },
])

const pages = pageRows([{ key: 'list', main: '{scheme}://{host}/{list}{/tail*}' }])

export const mailArchive = {
  hosts,
  feeds: defineFeedUrls('mail-archive', feeds, { hosts, checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
