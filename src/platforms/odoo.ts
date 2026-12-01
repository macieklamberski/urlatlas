import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Odoo's own site runs on www.odoo.com, and a database on its own domain is known only by its
// cookies, so feeds on either are built here but not claimed.
const hosts = { tenant: ['odoo.com'] }

const blogRegex = /^.+-\d+$/

const checks = { language: (value: string) => isLocale(value, { underscore: true }) }

const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}/blog/{blog}/feed', format: 'atom' },
  { key: 'blog', main: '{scheme}://{host}/{language}/blog/{blog}/feed', format: 'atom' },
])

// A blog is named `{slug}-{id}` in its path, after an optional language prefix such as `/fr` or
// `/en_GB`, on an Odoo host or on the site's own domain.
const pages = pageRows([
  { key: 'blog', main: '{scheme}://{host}/blog/{blog}{/tail*}', checks: { blog: blogRegex } },
  {
    key: 'blog',
    main: '{scheme}://{host}/{language}/blog/{blog}{/tail*}',
    checks: { blog: blogRegex },
  },
])

export const odooFeeds = defineFeedUrls('odoo', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

export const odooPages = definePageUrls(pages, { hosts, checks })

export const odoo = definePlatform({
  hosts,
  feeds: odooFeeds,
  pages: odooPages,
})
