import { isHostOrSubdomainOf } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['proboards.com', 'freeforums.net', 'boards.net'] }

// The apex, `www` and a nested host such as storage.proboards.com run ProBoards itself.
const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

const isPlatformHost = (host: string): boolean => {
  return isHostOrSubdomainOf(`https://${host}`, hosts.tenant)
}

// A forum on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss/public' }])

// On any host, a forum on its own domain reads below the platform's own hosts.
const pages = pageRows([
  { key: 'forum', main: '{scheme}://{forum}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}', checks: { host: isPlatformHost } },
  { key: 'forum', main: '{scheme}://{host}{/tail*}' },
])

export const proboards = definePlatform({
  hosts,
  feeds: defineFeedUrls('proboards', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts: pageHosts }),
})
