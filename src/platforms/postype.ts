import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['postype.com', 'www.postype.com'], tenants: ['postype.com'] }

// A subdomain feed redirects to the channel feed on www.postype.com, and http to https.
const feeds = defineFeedUrls(
  'postype',
  [
    {
      key: 'posts',
      main: 'https://www.postype.com/@{channel}/rss',
      aliases: ['{scheme}://{host}/rss'],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const postype = {
  hosts,
  feeds,
} satisfies Platform
