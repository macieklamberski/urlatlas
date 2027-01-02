import { isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { slugIdRegex } from '../../utils/urls.js'

// Odoo's own site runs on www.odoo.com, and a database on its own domain is known only by its
// cookies, so feeds on either are built here but not claimed.
export const hosts = { tenant: ['odoo.com'] }

export const checks = { language: (value: string) => isLocale(value, { underscore: true }) }

// A blog is named `{slug}-{id}` in its path, after an optional language prefix such as `/fr` or
// `/en_GB`, on an Odoo host or on the site's own domain.
const pages = urlRows([
  { key: 'blog', main: '{scheme}://{host}/blog/{blog}{/tail*}', checks: { blog: slugIdRegex } },
  {
    key: 'blog',
    main: '{scheme}://{host}/{language}/blog/{blog}{/tail*}',
    checks: { blog: slugIdRegex },
  },
])

export const odoo = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, tenantWww: true },
})
