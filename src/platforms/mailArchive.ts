import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['mail-archive.com', 'www.mail-archive.com'] }

const feeds = defineFeedUrls(
  'mail-archive',
  [
    { key: 'list', main: '{scheme}://{host}/{list}/maillist.xml', format: 'rss' },
    { key: 'list', main: '{scheme}://{host}/{list}/maillist.rdf', format: 'rdf' },
  ],
  { hosts: { exact: hosts.exact } },
)

export const mailArchive = {
  hosts,
  feeds,
} satisfies Platform
