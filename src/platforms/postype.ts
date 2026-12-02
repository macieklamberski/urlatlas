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
// A page without an image shows the site's empty thumbnail.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: 'https://d33pksfia2a94m.cloudfront.net/assets/img/empty/empty_thumbnail_seo.png',
    aliases: [
      'https://d33pksfia2a94m.cloudfront.net/assets/img/empty/empty_thumbnail_seo.png{?w,h,q}',
    ],
  },
  {
    key: 'icon',
    main: 'https://d3mcojo3jv0dbr.cloudfront.net{/path*}?w=200&h=200',
    aliases: ['https://d3mcojo3jv0dbr.cloudfront.net{/path*}{?w,h}'],
  },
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
  favicons: defineFaviconUrls('postype', favicons),
})
