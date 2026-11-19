import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// Odoo's own site runs on www.odoo.com, and a database on its own domain is known only by its
// cookies, so feeds on either are built here but not claimed.
const hosts = { tenants: ['odoo.com'] }

const feeds = defineFeedUrls(
  'odoo',
  [
    { key: 'blog', main: '{scheme}://{host}/blog/{blog}/feed', format: 'atom' },
    { key: 'blog', main: '{scheme}://{host}/{language}/blog/{blog}/feed', format: 'atom' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { language: (value) => isLocale(value, { underscore: true }) },
  },
)

export const odoo = {
  hosts,
  feeds,
} satisfies Platform
