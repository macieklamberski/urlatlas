import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['www.ximalaya.com', 'ximalaya.com'] }

// An album id is digits.
const checks = { albumId: digitsRegex }

const feeds = [{ key: 'album', main: 'https://www.ximalaya.com/album/{albumId}.xml' }] as const

const pages = [] as const

export const ximalaya = {
  hosts,
  feeds: defineFeedUrls('ximalaya', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
