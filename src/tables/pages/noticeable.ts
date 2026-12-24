import { isHostOrSubdomainOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['noticeable.news'] }

const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

// A comma joins labels on a page, and `/{a},{b}.rss` answers 404.
const labelRegex = /^[^,]+$/

export const checks = { label: labelRegex }

const isPlatformHost = (host: string): boolean => {
  return isHostOrSubdomainOf(`https://${host}`, hosts.tenant)
}

// A newspage sits on a tenant host or on its own domain. Any other host of noticeable.news is the
// platform's own. A page combining labels, `/labels/{a},{b}`, has no feed of its own.
const pages = urlRows([
  { key: 'label', main: '{scheme}://{newspage}.{domain}/labels/{label}' },
  { key: 'newspage', main: '{scheme}://{newspage}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}', checks: { host: isPlatformHost } },
  { key: 'label', main: '{scheme}://{host}/labels/{label}' },
  { key: 'newspage', main: '{scheme}://{host}{/tail*}' },
])

export const noticeable = definePageUrls(pages, {
  hosts: pageHosts,
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
