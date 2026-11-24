import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Misskey is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = feedRows([
  { key: 'posts', main: '{root}/@{username}.atom', format: 'atom' },
  { key: 'posts', main: '{root}/@{username}.rss', format: 'rss' },
  { key: 'posts', main: '{root}/@{username}.json', format: 'json' },
])

// A feed URL, as `/@alice.atom`, names its profile too. A remote handle, `@user@host.tld`, holds
// dots, so only the feed suffixes are cut.
const pages = pageRows([
  {
    key: 'profile',
    main: '{root}/@{username}.atom/{*}',
    aliases: ['{root}/@{username}.rss/{*}', '{root}/@{username}.json/{*}'],
  },
  { key: 'profile', main: '{root}/@{username}/{*}' },
])

export const misskey = {
  feeds: defineFeedUrls('misskey', feeds),
  pages: definePageUrls(pages, { isRootAtOrigin: true }),
} satisfies Platform
