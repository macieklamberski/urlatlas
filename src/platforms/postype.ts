import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['postype.com', 'www.postype.com'], tenants: ['postype.com'] }

// A subdomain feed redirects to the channel feed on www.postype.com, and http to https.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://www.postype.com/@{channel}/rss',
    aliases: ['{scheme}://{host}/rss'],
  },
])

// A channel's own page, and under it a post or a tab of the channel. A channel also sits on its own
// subdomain.
const pages = pageRows([
  { key: 'channel', main: 'https://www.postype.com/@{channel}' },
  { key: 'post', main: 'https://www.postype.com/@{channel}/{*}' },
  { key: 'subdomain', main: '{scheme}://{channel}.{domain}/{*}' },
])

export const postype = {
  hosts,
  feeds: defineFeedUrls('postype', feeds, { hosts: { tenants: hosts.tenants } }),
  pages: definePageUrls(pages, { hosts: { tenants: hosts.tenants } }),
} satisfies Platform
