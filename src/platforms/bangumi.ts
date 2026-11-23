import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['bgm.tv', 'bangumi.tv', 'chii.in'] }

const feeds = feedRows([
  { key: 'collections', main: '{scheme}://{host}/feed/user/{username}/interests' },
  { key: 'timeline', main: '{scheme}://{host}/feed/user/{username}/timeline' },
  { key: 'blog', main: '{scheme}://{host}/feed/blog/all' },
])

const pages = pageRows([
  { key: 'user', main: '{scheme}://{host}/user/{username}/{*}' },
  { key: 'home', main: '{scheme}://{host}/{*}' },
])

export const bangumi = {
  hosts,
  feeds: defineFeedUrls('bangumi', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
