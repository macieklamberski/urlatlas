import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['world.hey.com'] }

const feeds = feedRows([{ key: 'blog', main: 'https://world.hey.com/{username}/feed.atom' }])

const pages = pageRows([{ key: 'blog', main: 'https://world.hey.com/{username}/{*}' }])

export const heyWorld = {
  hosts,
  feeds: defineFeedUrls('hey-world', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
