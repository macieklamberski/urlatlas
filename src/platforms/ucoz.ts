import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { getBrandDomainRegex, positiveIntegerRegex } from '../utils/urls.js'

// uCoz's own `ucoz.*` domains. A site on uCoz's free domains, such as at.ua or narod.ru, or on its
// own domain is known only by its marker, so its feeds are built but not claimed.
const hosts = { tenants: [getBrandDomainRegex('ucoz')] }

// A forum section id is a number from 1 up: section 0 is the forum index.
const checks = { sectionId: positiveIntegerRegex }

const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}/blog/rss' },
  { key: 'board', main: '{scheme}://{host}/board/rss' },
  { key: 'dir', main: '{scheme}://{host}/dir/rss' },
  { key: 'load', main: '{scheme}://{host}/load/rss' },
  { key: 'news', main: '{scheme}://{host}/news/rss' },
  { key: 'photo', main: '{scheme}://{host}/photo/rss' },
  { key: 'publ', main: '{scheme}://{host}/publ/rss' },
  { key: 'stuff', main: '{scheme}://{host}/stuff/rss' },
  {
    key: 'forum',
    main: '{scheme}://{host}/forum/rss',
    // uCoz serves the forum feed as section 0 too.
    aliases: ['{scheme}://{host}/forum/0-0-0-37'],
  },
  { key: 'forum-section', main: '{scheme}://{host}/forum/{sectionId}-0-0-37' },
])

// The apex, `www` and a nested host run uCoz itself. A site on its own domain is known only by its
// cookie, so its path is read under its origin. Forum section 0 is the forum index.
const pages = pageRows([
  { key: 'site', main: '{scheme}://{site}.{domain}/{*}' },
  { key: 'platform', main: '{scheme}://{domain}/{*}' },
  { key: 'platform', main: '{scheme}://{label}.{site}.{domain}/{*}' },
  { key: 'forum-section', main: '{root}/forum/{sectionId}-{topic}/{*}' },
  { key: 'forum-section', main: '{root}/forum/{sectionId}/{*}' },
  { key: 'blog', main: '{root}/blog/{*}' },
  { key: 'board', main: '{root}/board/{*}' },
  { key: 'dir', main: '{root}/dir/{*}' },
  { key: 'forum', main: '{root}/forum/{*}' },
  { key: 'load', main: '{root}/load/{*}' },
  { key: 'news', main: '{root}/news/{*}' },
  { key: 'photo', main: '{root}/photo/{*}' },
  { key: 'publ', main: '{root}/publ/{*}' },
  { key: 'stuff', main: '{root}/stuff/{*}' },
  { key: 'home', main: '{root}/{*}' },
])

export const ucoz = {
  hosts,
  feeds: defineFeedUrls('ucoz', feeds, { hosts, isWwwTenantPrefix: true, checks }),
  pages: definePageUrls(pages, { hosts, isWwwTenantPrefix: true, checks }),
} satisfies Platform
