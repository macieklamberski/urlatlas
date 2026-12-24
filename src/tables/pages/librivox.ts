import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['librivox.org'] }

// An audiobook id is digits, so a file such as rss/robots.txt is not one.
export const checks = { audiobookId: digitsRegex }

// An audiobook page is one segment, its slug. Every other page is the site's.
const pages = urlRows([
  { key: 'audiobook', main: '{scheme}://librivox.org/{slug}' },
  { key: 'site', main: '{scheme}://librivox.org{/tail*}' },
])

export const librivox = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })
