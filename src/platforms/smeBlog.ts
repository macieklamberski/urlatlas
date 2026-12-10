import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { exact: ['blog.sme.sk'] }

// A blogger's own host, as `alice.blog.sme.sk`, redirects its feed to the path under the same name.
const feedHosts = { tenant: ['blog.sme.sk'] }

const feeds = feedRows([
  { key: 'site', main: 'https://blog.sme.sk/rss' },
  {
    key: 'posts',
    main: 'https://blog.sme.sk/{username}/rss',
    aliases: ['{scheme}://{username}.blog.sme.sk/rss'],
  },
])

const pages = urlRows([
  { key: 'home', main: 'https://blog.sme.sk' },
  { key: 'blog', main: 'https://blog.sme.sk/{username}{/tail*}' },
])

export const smeBlog = definePlatform({
  hosts,
  feeds: defineFeedUrls('sme-blog', feeds, { hosts: feedHosts }),
  pages: definePageUrls(pages),
})
