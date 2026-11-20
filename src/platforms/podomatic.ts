import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['podomatic.com', 'www.podomatic.com'], tenants: ['podomatic.com'] }

const feeds = [
  {
    key: 'show',
    main: '{scheme}://{host}/rss2.xml',
    aliases: ['{scheme}://{host}/archive/rss2.xml'],
  },
] as const

const pages = [] as const

export const podomatic = {
  hosts,
  feeds: defineFeedUrls('podomatic', feeds, { hosts: { tenants: hosts.tenants } }),
  pages: defineUrls(pages, { hosts: { tenants: hosts.tenants } }),
} satisfies Platform
