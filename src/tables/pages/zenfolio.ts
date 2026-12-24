import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['zenfolio.com'] }

// The apex and a nested host such as cdn.zenfolio.com run Zenfolio itself.
const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

// Every site loads its stylesheet from cdn.zenfolio.com/zf/, on a custom domain too.
const pages = urlRows([
  { key: 'asset', main: '{scheme}://cdn.zenfolio.com/zf{/tail*}' },
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const zenfolio = definePageUrls(pages, {
  hosts: pageHosts,
  lenient: { textCase: true },
})
