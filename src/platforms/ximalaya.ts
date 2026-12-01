import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['www.ximalaya.com', 'ximalaya.com'] }

const checks = { albumId: digitsRegex }

const feeds = feedRows([{ key: 'album', main: 'https://www.ximalaya.com/album/{albumId}.xml' }])

// An album page also sits under its owner's id, the legacy spelling.
const pages = pageRows([
  { key: 'album', main: 'https://www.ximalaya.com/album/{albumId}{/tail*}' },
  { key: 'album', main: 'https://www.ximalaya.com/{userId}/album/{albumId}{/tail*}' },
])

export const ximalayaFeeds = defineFeedUrls('ximalaya', feeds, { checks })

export const ximalayaPages = definePageUrls(pages, { checks })

export const ximalaya = definePlatform({
  hosts,
  feeds: ximalayaFeeds,
  pages: ximalayaPages,
})
