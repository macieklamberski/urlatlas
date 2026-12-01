import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['proboards.com', 'freeforums.net', 'boards.net'] }

// The apex, `www` and a nested host such as storage.proboards.com run ProBoards itself.
const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

// A forum on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss/public' }])

const pages = pageRows([
  { key: 'forum', main: '{scheme}://{forum}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const proboardsFeeds = defineFeedUrls('proboards', feeds, { hosts })

export const proboardsPages = definePageUrls(pages, { hosts: pageHosts })

export const proboards = definePlatform({
  hosts,
  feeds: proboardsFeeds,
  pages: proboardsPages,
})
