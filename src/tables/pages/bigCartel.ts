import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['bigcartel.com'] }

// The apex, `www` and a nested host such as my.bigcartel.com run Big Cartel itself.
const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

const checks = { theme: digitsRegex, version: digitsRegex }

const pages = urlRows([
  { key: 'store', main: '{scheme}://{store}.{domain}{/tail*}' },
  // Every store loads its theme's stylesheet from this path, on its own domain too.
  { key: 'asset', main: '{scheme}://{host}/theme_stylesheets/{theme}/{version}/theme.css' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const bigCartel = definePageUrls(pages, {
  hosts: pageHosts,
  checks,
  lenient: { textCase: true },
})
