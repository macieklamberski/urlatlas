import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['wildapricot.org'] }

// A module page sits under its path, and a blog on the home page at the root.
const pages = urlRows([
  { key: 'module', main: '{scheme}://{host}{/path*}' },
  { key: 'home', main: '{scheme}://{host}' },
])

export const wildApricot = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
