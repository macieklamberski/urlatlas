import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['proboards.com', 'freeforums.net', 'boards.net'] }

// The apex, `www` and a nested host such as storage.proboards.com run ProBoards itself.
const pageHosts = {
  exact: [
    /^(?:[a-z0-9-]+\.)*proboards\.com$/,
    /^(?:[a-z0-9-]+\.)*freeforums\.net$/,
    /^(?:[a-z0-9-]+\.)*boards\.net$/,
  ],
  tenants: hosts.tenants,
}

// A forum on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss/public' }])

const pages = pageRows([
  { key: 'forum', main: '{scheme}://{forum}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const proboards = {
  hosts,
  feeds: defineFeedUrls('proboards', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts: pageHosts }),
} satisfies Platform
