import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['teletype.in'] }

const feeds = feedRows([
  { key: 'posts', main: 'https://teletype.in/rss/{username}', format: 'rss' },
  { key: 'posts', main: 'https://teletype.in/atom/{username}', format: 'atom' },
])

const pages = pageRows([{ key: 'blog', main: 'https://teletype.in/@{username}{/tail*}' }])

export const teletypeFeeds = defineFeedUrls('teletype', feeds)

export const teletypePages = definePageUrls(pages)

export const teletype = definePlatform({
  hosts,
  feeds: teletypeFeeds,
  pages: teletypePages,
})
