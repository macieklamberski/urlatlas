import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['x.com', 'twitter.com'] }

const feeds = feedRows([])

const pages = pageRows([])

// An avatar's suffix names its size: `_normal` is 48 by 48 pixels and `_400x400` the largest.
const favicons = faviconRows([
  {
    key: 'icon',
    main: 'https://pbs.twimg.com/profile_images/{id}/{name}_400x400.{extension}',
    aliases: ['https://pbs.twimg.com/profile_images/{id}/{name}_normal.{extension}'],
  },
])

export const x = definePlatform({
  hosts,
  feeds: defineFeedUrls('x', feeds),
  pages: definePageUrls(pages, { hosts }),
  favicons: defineFaviconUrls('x', favicons),
})
