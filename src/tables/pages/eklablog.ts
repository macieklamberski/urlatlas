import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['eklablog.com', 'shonenblog.com'] }

// The apex, `www` and a nested host such as connect.eklablog.com run Eklablog itself.
const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

const pages = urlRows([
  // Every blog page loads its login ping script from connect.eklablog.com, on a custom domain too.
  { key: 'connect', main: '{scheme}://connect.eklablog.com{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const eklablog = definePageUrls(pages, { hosts: pageHosts })
