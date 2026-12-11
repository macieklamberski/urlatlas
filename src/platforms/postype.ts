import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { exact: ['postype.com', 'www.postype.com'], tenant: ['postype.com'] }

// A subdomain feed redirects to the channel feed on www.postype.com, and http to https.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://www.postype.com/@{channel}/rss',
    aliases: ['{scheme}://{channel}.postype.com/rss', '{scheme}://{host}/rss'],
  },
])

// A channel's own page and its feed, and under it a post or a tab of the channel. A channel also
// sits on its own subdomain.
const pages = urlRows([
  {
    key: 'channel',
    main: 'https://www.postype.com/@{channel}',
    aliases: ['https://www.postype.com/@{channel}/rss'],
  },
  { key: 'post', main: 'https://www.postype.com/@{channel}{/tail*}' },
  { key: 'subdomain', main: '{scheme}://{channel}.{domain}{/tail*}' },
])

export const postype = definePlatform({
  hosts,
  feeds: defineFeedUrls('postype', feeds, {
    hosts: { tenant: hosts.tenant },
    lenient: { trailingSlash: true },
  }),
  pages: definePageUrls(pages, {
    hosts: { tenant: hosts.tenant },
    lenient: { trailingSlash: true },
  }),
})
