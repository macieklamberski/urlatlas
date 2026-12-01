import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['world.hey.com'] }

const feeds = feedRows([{ key: 'blog', main: 'https://world.hey.com/{username}/feed.atom' }])

const pages = pageRows([{ key: 'blog', main: 'https://world.hey.com/{username}{/tail*}' }])

export const heyWorld = definePlatform({
  hosts,
  feeds: defineFeedUrls('hey-world', feeds),
  pages: definePageUrls(pages),
})
