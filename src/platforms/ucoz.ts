import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { getBrandDomainCheck, positiveIntegerRegex } from '../utils/urls.js'

// uCoz's own `ucoz.*` domains. A site on uCoz's free domains, such as at.ua or narod.ru, or on its
// own domain is known only by its marker, so its feeds are built but not claimed.
const hosts = { tenant: [getBrandDomainCheck('ucoz')] }

// A forum section id is a number from 1 up: section 0 is the forum index.
const feedChecks = { sectionId: positiveIntegerRegex }
const pageChecks = feedChecks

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

// The apex and `www` run uCoz itself. A site on its own domain is known only by its
// cookie, so its path is read under its origin. Forum section 0 is the forum index.
const pages = pageRows([
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{domain}{/tail*}' },
  { key: 'forum-section', main: '{scheme}://{host}/forum/{sectionId}-{topic}{/tail*}' },
  { key: 'forum-section', main: '{scheme}://{host}/forum/{sectionId}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}/blog{/tail*}' },
  { key: 'board', main: '{scheme}://{host}/board{/tail*}' },
  { key: 'dir', main: '{scheme}://{host}/dir{/tail*}' },
  { key: 'forum', main: '{scheme}://{host}/forum{/tail*}' },
  { key: 'load', main: '{scheme}://{host}/load{/tail*}' },
  { key: 'news', main: '{scheme}://{host}/news{/tail*}' },
  { key: 'photo', main: '{scheme}://{host}/photo{/tail*}' },
  { key: 'publ', main: '{scheme}://{host}/publ{/tail*}' },
  { key: 'stuff', main: '{scheme}://{host}/stuff{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const ucoz = {
  hosts,
  feeds: defineFeedUrls('ucoz', feeds, {
    hosts,
    isWwwTenantPrefix: true,
    checks: feedChecks,
  }),
  pages: definePageUrls(pages, {
    hosts,
    isWwwTenantPrefix: true,
    checks: pageChecks,
  }),
} satisfies Platform
