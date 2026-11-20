import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['mail-archive.com', 'www.mail-archive.com'] }

// A list is archived under its posting address, which holds an `@`, written so or as `%40`.
const listRegex = /^.*(?:@|%40).*$/i

const feeds = defineFeedUrls(
  'mail-archive',
  [
    { key: 'list', main: '{scheme}://{host}/{list}/maillist.xml', format: 'rss' },
    { key: 'list', main: '{scheme}://{host}/{list}/maillist.rdf', format: 'rdf' },
  ],
  {
    hosts: { exact: hosts.exact },
    checks: { list: listRegex },
  },
)

export const mailArchive = {
  hosts,
  feeds,
} satisfies Platform
