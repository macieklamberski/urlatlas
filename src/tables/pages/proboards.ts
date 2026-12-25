import { isHostOrSubdomainOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['proboards.com', 'freeforums.net', 'boards.net', 'forums.net'] }

// The apex, `www` and a nested host such as storage.proboards.com run ProBoards itself.
const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

const isPlatformHost = (host: string): boolean => {
  return isHostOrSubdomainOf(`https://${host}`, hosts.tenant)
}

// On any host, a forum on its own domain reads below the platform's own hosts.
const pages = urlRows([
  { key: 'forum', main: '{scheme}://{forum}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}', checks: { host: isPlatformHost } },
  { key: 'forum', main: '{scheme}://{host}{/tail*}' },
])

export const proboards = definePageUrls(pages, { hosts: pageHosts })
