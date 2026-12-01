import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['postype.com', 'www.postype.com'], tenant: ['postype.com'] }

// A subdomain feed redirects to the channel feed on www.postype.com, and http to https.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://www.postype.com/@{channel}/rss',
    aliases: ['{scheme}://{channel}.postype.com/rss', '{scheme}://{host}/rss'],
  },
])

// A channel's own page, and under it a post or a tab of the channel. A channel also sits on its own
// subdomain.
const pages = pageRows([
  { key: 'channel', main: 'https://www.postype.com/@{channel}' },
  { key: 'post', main: 'https://www.postype.com/@{channel}{/tail*}' },
  { key: 'subdomain', main: '{scheme}://{channel}.{domain}{/tail*}' },
])

// The CDN crops to a square only when both sides fit inside the raw file, which is often under
// 400 pixels on a side. A channel without an avatar carries an image off this host.
const favicons = faviconRows([
  {
    key: 'icon',
    main: 'https://d3mcojo3jv0dbr.cloudfront.net{/path*}?w=200&h=200',
    aliases: ['https://d3mcojo3jv0dbr.cloudfront.net{/path*}{?w,h}'],
  },
])

export const postypeFeeds = defineFeedUrls('postype', feeds, {
  hosts: { tenant: hosts.tenant },
  lenient: { trailingSlash: true },
})

export const postypePages = definePageUrls(pages, { hosts: { tenant: hosts.tenant } })

export const postypeFavicons = defineFaviconUrls('postype', favicons)

export const postype = definePlatform({
  hosts,
  feeds: postypeFeeds,
  pages: postypePages,
  favicons: postypeFavicons,
})
