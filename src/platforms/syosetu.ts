import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['mypage.syosetu.com'] }

// A writer id is digits.
const checks = { writerId: digitsRegex }

const feeds = feedRows([
  { key: 'author', main: 'https://api.syosetu.com/writernovel/{writerId}.Atom' },
  { key: 'activity', main: 'https://api.syosetu.com/writer/{writerId}.Atom' },
  { key: 'all-novels', main: 'https://api.syosetu.com/allnovel.Atom' },
])

const pages = pageRows([{ key: 'writer', main: 'https://mypage.syosetu.com/{writerId}/{*}' }])

export const syosetu = {
  hosts,
  feeds: defineFeedUrls('syosetu', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
