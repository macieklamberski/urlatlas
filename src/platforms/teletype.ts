import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { exact: ['teletype.in'] }

const feeds = feedRows([
  { key: 'posts', main: 'https://teletype.in/rss/{username}', format: 'rss' },
  { key: 'posts', main: 'https://teletype.in/atom/{username}', format: 'atom' },
])

const pages = urlRows([{ key: 'blog', main: 'https://teletype.in/@{username}{/tail*}' }])

export const teletype = definePlatform({
  hosts,
  feeds: defineFeedUrls('teletype', feeds),
  pages: definePageUrls(pages),
})
