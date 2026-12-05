import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, urlRows } from '../utils/rows.js'

export const hosts = { exact: ['bitchute.com', 'www.bitchute.com', 'old.bitchute.com'] }

// A channel page links no feed. The www feed redirects to api.bitchute.com, the spelling feeds are
// stored at, so the table reads both and builds the api one. old.bitchute.com serves the same
// items, but links each one on old.bitchute.com.
const feeds = feedRows([
  {
    key: 'channel',
    main: 'https://api.bitchute.com/feeds/rss/channel/{channel}/',
    aliases: ['https://www.bitchute.com/feeds/rss/channel/{channel}/'],
  },
  { key: 'channel', main: 'https://old.bitchute.com/feeds/rss/channel/{channel}/' },
])

const pages = urlRows([{ key: 'channel', main: '{scheme}://{host}/channel/{channel}{/tail*}' }])

const channelImageHosts = { exact: [/^static-\d+\.bitchute\.com$/] }

// The `_large` rendition is 570 by 556, the `_medium` one a 400 by 400 square.
// A channel without an image shows the site's share image.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://bcfiles.bitchute.com/img/share/bc-sharing.webp' },
  {
    key: 'icon',
    main: '{scheme}://{host}/live/channel_images/{channel}/{image}_medium.{extension}',
    aliases: ['{scheme}://{host}/live/channel_images/{channel}/{image}_large.{extension}'],
  },
])

export const bitchute = definePlatform({
  hosts,
  feeds: defineFeedUrls('bitchute', feeds),
  pages: definePageUrls(pages, { hosts, lenient: { textCase: true } }),
  favicons: defineFaviconUrls('bitchute', favicons, {
    hosts: channelImageHosts,
  }),
})
