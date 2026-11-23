import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['ch.nicovideo.jp'] }

const feeds = [
  { key: 'videos', main: 'https://ch.nicovideo.jp/{channel}/video?rss=2.0' },
  { key: 'live', main: 'https://ch.nicovideo.jp/{channel}/live?rss=2.0' },
  { key: 'blog', main: 'https://ch.nicovideo.jp/{channel}/blomaga/nico/feed' },
] as const

// A channel name is letters, digits, underscores and hyphens.
const pages = [
  {
    key: 'live',
    main: 'https://ch.nicovideo.jp/{channel}/live/{*}',
    checks: { channel: wordOrHyphenRegex },
  },
  {
    key: 'blomaga',
    main: 'https://ch.nicovideo.jp/{channel}/blomaga/{*}',
    checks: { channel: wordOrHyphenRegex },
  },
  {
    key: 'channel',
    main: 'https://ch.nicovideo.jp/{channel}/{*}',
    checks: { channel: wordOrHyphenRegex },
  },
] as const

export const niconico = {
  hosts,
  feeds: defineFeedUrls('niconico', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
