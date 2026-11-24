import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['www.ximalaya.com', 'ximalaya.com'] }

const feedChecks = { albumId: digitsRegex }
const pageChecks = feedChecks

const feeds = feedRows([{ key: 'album', main: 'https://www.ximalaya.com/album/{albumId}.xml' }])

// An album page also sits under its owner's id, the legacy spelling.
const pages = pageRows([
  { key: 'album', main: 'https://www.ximalaya.com/album/{albumId}{/tail*}' },
  { key: 'album', main: 'https://www.ximalaya.com/{userId}/album/{albumId}{/tail*}' },
])

export const ximalaya = {
  hosts,
  feeds: defineFeedUrls('ximalaya', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
