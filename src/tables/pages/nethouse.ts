import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['nethouse.ru', 'nethouse.me'] }

// `www` and a nested host of a platform domain are the platform's own. `www` in front of a site's
// label is that site.
const pageHosts = {
  exact: [/^(?:[a-z0-9-]+\.)+nethouse\.ru$/, /^(?:[a-z0-9-]+\.)+nethouse\.me$/],
  tenant: hosts.tenant,
}

const pages = urlRows([
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const nethouse = definePageUrls(pages, { hosts: pageHosts })
