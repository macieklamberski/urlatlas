import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['parsiblog.com', 'parsiblog.ir'] }

// Parsiblog serves no HTTPS, and a blog serves the same feeds on either domain and on its older
// .aspx paths.
const feeds = [
  {
    key: 'posts',
    main: '{scheme}://{host}/rss/',
    format: 'rss',
    aliases: ['{scheme}://{host}/RSS.aspx', '{scheme}://{host}/Mag/RSS.aspx'],
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/atom/',
    format: 'atom',
    aliases: ['{scheme}://{host}/ATOM.aspx'],
  },
] as const

const pages = [] as const

export const parsiblog = {
  hosts,
  feeds: defineFeedUrls('parsiblog', feeds, { hosts, isWwwTenantPrefix: true }),
  pages: defineUrls(pages, { hosts, isWwwTenantPrefix: true }),
} satisfies Platform
