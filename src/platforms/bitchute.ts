import { defineTable } from 'urlmason'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['bitchute.com', 'www.bitchute.com', 'old.bitchute.com'] }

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

const pages = pageRows([{ key: 'channel', main: '{scheme}://{host}/channel/{channel}{/tail*}' }])

// The player answers on www, and the apex answers 301 to it. The video page names the same video,
// and old.bitchute.com serves the old site's page and player for it.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.bitchute.com/embed/{videoId}/',
    aliases: ['{scheme}://{host}/embed/{videoId}/', '{scheme}://{host}/video/{videoId}/'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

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
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
  favicons: defineFaviconUrls('bitchute', favicons, {
    hosts: channelImageHosts,
  }),
})
