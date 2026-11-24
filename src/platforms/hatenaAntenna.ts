import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['a.hatena.ne.jp'] }

// A Hatena ID starts with a letter, and goes on in letters, digits, underscores and hyphens.
const usernameRegex = /^[a-zA-Z][\w-]*$/

const feedChecks = { username: usernameRegex }
const pageChecks = feedChecks

// The page links its feeds over http, and the same spelling dedupes against that link.
const feeds = feedRows([
  { key: 'group', main: 'http://a.hatena.ne.jp/{username}/rss?gid={groupId}' },
  { key: 'antenna', main: 'http://a.hatena.ne.jp/{username}/rss' },
])

// The simple view, the feed, the OPML and the paged views are pages of the whole antenna. A page
// of one group names it in `gid`.
const pages = pageRows([
  { key: 'group', main: 'https://a.hatena.ne.jp/{username}{/tail*}?gid={groupId}' },
  { key: 'antenna', main: 'https://a.hatena.ne.jp/{username}{/tail*}' },
])

export const hatenaAntenna = {
  hosts,
  feeds: defineFeedUrls('hatena-antenna', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
