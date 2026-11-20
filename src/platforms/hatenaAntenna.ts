import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['a.hatena.ne.jp'] }

// A Hatena ID starts with a letter, and goes on in letters, digits, underscores and hyphens.
const usernameRegex = /^[a-zA-Z][\w-]*$/

const checks = { username: usernameRegex }

// The page links its feeds over http, and the same spelling dedupes against that link.
const feeds = feedRows([
  { key: 'group', main: 'http://a.hatena.ne.jp/{username}/rss?gid={groupId}' },
  { key: 'antenna', main: 'http://a.hatena.ne.jp/{username}/rss' },
])

// The simple view, the feed, the OPML and the paged views are pages of the whole antenna. A page
// of one group names it in `gid`.
const pages = pageRows([
  { key: 'group', main: 'https://a.hatena.ne.jp/{username}/{*}?gid={groupId}' },
  { key: 'antenna', main: 'https://a.hatena.ne.jp/{username}/{*}' },
])

export const hatenaAntenna = {
  hosts,
  feeds: defineFeedUrls('hatena-antenna', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
