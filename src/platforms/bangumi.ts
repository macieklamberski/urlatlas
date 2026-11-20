import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['bgm.tv', 'bangumi.tv', 'chii.in'] }

const feeds = [
  { key: 'collections', main: '{scheme}://{host}/feed/user/{username}/interests' },
  { key: 'timeline', main: '{scheme}://{host}/feed/user/{username}/timeline' },
  { key: 'blog', main: '{scheme}://{host}/feed/blog/all' },
] as const

const pages = [] as const

export const bangumi = {
  hosts,
  feeds: defineFeedUrls('bangumi', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
