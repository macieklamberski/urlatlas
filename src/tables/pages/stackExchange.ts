import type { UrlTableOptions } from 'urlmason'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// Standalone domains from SE API: https://api.stackexchange.com/2.3/sites
const siteDomains = [
  'stackoverflow.com',
  'serverfault.com',
  'superuser.com',
  'askubuntu.com',
  'stackapps.com',
  'mathoverflow.net',
]

const domains = [...siteDomains, 'stackexchange.com']

// A site's meta, such as music.meta.stackexchange.com or ru.meta.stackoverflow.com, serves the
// same feeds one label deeper.
const feedDomains = [...domains, 'meta.stackexchange.com', 'meta.stackoverflow.com']

export const hosts = { exact: domains, tenant: feedDomains }

// The sorts a tag feed serves. Any other sort, as `week` or `hot`, serves the active sort.
export const sorts = ['newest', 'active', 'votes'] as const

// A question id and a user id are digits.
export const checks = { questionId: digitsRegex, userId: digitsRegex }

export const options: UrlTableOptions = { hosts: { exact: siteDomains, tenant: feedDomains } }

// A tag page takes its sort from `sort` or `tab`. The network host serves only its home page.
const pages = urlRows([
  { key: 'tag', main: '{scheme}://{host}/questions/tagged/{tag}{/tail*}?sort={sort}' },
  { key: 'tag', main: '{scheme}://{host}/questions/tagged/{tag}{/tail*}?tab={sort}' },
  { key: 'tag', main: '{scheme}://{host}/questions/tagged/{tag}{/tail*}' },
  { key: 'question', main: '{scheme}://{host}/questions/{questionId}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/users/{userId}{/tail*}' },
  { key: 'collective', main: '{scheme}://{host}/collectives/{collective}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}/' },
  { key: 'home', main: '{scheme}://stackexchange.com/' },
])

export const stackExchange = definePageUrls(pages, {
  ...options,
  checks,
  lenient: { textCase: true },
})
