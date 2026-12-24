import { isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['instatus.com'] }

export const checks = { language: isLocale }

// The apex and `www` are Instatus's own site.
const pages = urlRows([
  { key: 'status', main: '{scheme}://{host}{/tail*}' },
  { key: 'platform', main: '{scheme}://instatus.com{/tail*}' },
])

export const instatus = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { tenantWww: true },
})
