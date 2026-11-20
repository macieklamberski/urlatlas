import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['postype.com', 'www.postype.com'], tenants: ['postype.com'] }

// A subdomain feed redirects to the channel feed on www.postype.com, and http to https.
const feeds = [
  {
    key: 'posts',
    main: 'https://www.postype.com/@{channel}/rss',
    aliases: ['{scheme}://{host}/rss'],
  },
] as const

const pages = [] as const

export const postype = {
  hosts,
  feeds: defineFeedUrls('postype', feeds, { hosts: { tenants: hosts.tenants } }),
  pages: defineUrls(pages, { hosts: { tenants: hosts.tenants } }),
} satisfies Platform
