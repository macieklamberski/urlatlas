import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['www.ximalaya.com', 'ximalaya.com'] }

// An album id is digits.
const checks = { albumId: digitsRegex }

const feeds = [{ key: 'album', main: 'https://www.ximalaya.com/album/{albumId}.xml' }] as const

// An album page also sits under its owner's id, the legacy spelling.
const pages = [
  { key: 'album', main: 'https://www.ximalaya.com/album/{albumId}/{*}' },
  { key: 'album', main: 'https://www.ximalaya.com/{userId}/album/{albumId}/{*}' },
] as const

export const ximalaya = {
  hosts,
  feeds: defineFeedUrls('ximalaya', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
