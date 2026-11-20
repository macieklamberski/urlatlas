import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['postype.com', 'www.postype.com'], tenants: ['postype.com'] }

// A subdomain feed redirects to the channel feed on www.postype.com, and http to https.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://www.postype.com/@{channel}/rss',
    aliases: ['{scheme}://{host}/rss'],
  },
])

// A channel's own page, and under it a post or a tab of the channel.
const pages = pageRows([
  { key: 'channel', main: 'https://www.postype.com/@{channel}' },
  { key: 'post', main: 'https://www.postype.com/@{channel}/{*}' },
])

export const postype = {
  hosts,
  feeds: defineFeedUrls('postype', feeds, { hosts: { tenants: hosts.tenants } }),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
