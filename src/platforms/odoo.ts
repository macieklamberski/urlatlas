import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Odoo's own site runs on www.odoo.com, and a database on its own domain is known only by its
// cookies, so feeds on either are built here but not claimed.
const hosts = { tenants: ['odoo.com'] }

const checks = { language: (value: string) => isLocale(value, { underscore: true }) }

const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}/blog/{blog}/feed', format: 'atom' },
  { key: 'blog', main: '{scheme}://{host}/{language}/blog/{blog}/feed', format: 'atom' },
])

const pages = pageRows([])

export const odoo = {
  hosts,
  feeds: defineFeedUrls('odoo', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
