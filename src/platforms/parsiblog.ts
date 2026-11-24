import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['parsiblog.com', 'parsiblog.ir'] }

// Parsiblog serves no HTTPS, and a blog serves the same feeds on either domain and on its older
// .aspx paths.
const feeds = feedRows([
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
])

const pages = pageRows([{ key: 'blog', main: 'http://{blog}.{domain}{/tail*}' }])

export const parsiblog = {
  hosts,
  feeds: defineFeedUrls('parsiblog', feeds, { hosts, isWwwTenantPrefix: true }),
  pages: definePageUrls(pages, { hosts, isWwwTenantPrefix: true }),
} satisfies Platform
