import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

export const hosts = { tenant: ['discourse.group', 'trydiscourse.com'] }

// The periods a top list serves. Any other word builds a feed that answers 400.
export const periods = ['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all'] as const

// The format suffixes of a page. A `.rss` one is its feed, and any other dot belongs to the slug.
const pageFormatRegex = /^(?:json|html|md)$/i

// A top list page names its period as a word, read in any letter case.
const pageChecks = { topicId: digitsRegex, period: wordRegex, format: pageFormatRegex }

// A page reads from the forum's root, which a platform subdomain serves from and an install on its
// own domain names in its setup markup as the base. A topic and a tag also answer with a format
// suffix, as `.json`. A category takes a `/none` or `/all` subcategory tail and an `/l/{filter}`
// list tail, and a tag the list tail, which its feed leaves out. A top list takes its period in the
// path or the query, and any page the rows above do not name reads as the latest topics. Each feed
// URL reads as the page of what it follows.
const pages = urlRows([
  { key: 'topic', main: '{scheme}://{host}{/base*}/t/{slug}/{topicId}.{format}{/tail*}' },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/t/{slug}/{topicId}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/t/{slug}/{topicId}.rss'],
  },
  { key: 'user', main: '{scheme}://{host}{/base*}/u/{username}{/tail*}' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/none/l/{filter}' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/all/l/{filter}' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/l/{filter}' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/none' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/all' },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/c{/category*}',
    aliases: ['{scheme}://{host}{/base*}/c{/category*}.rss'],
  },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}/{id}/l/{filter}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}/l/{filter}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}/{id}.{format}' },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/tag/{slug}/{id}',
    aliases: ['{scheme}://{host}{/base*}/tag/{slug}/{id}.rss'],
  },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}.{format}' },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/tag/{slug}',
    aliases: ['{scheme}://{host}{/base*}/tag/{slug}.rss'],
  },
  { key: 'top', main: '{scheme}://{host}{/base*}/top/{period}' },
  {
    key: 'top',
    main: '{scheme}://{host}{/base*}/top{?period}',
    aliases: ['{scheme}://{host}{/base*}/top.rss{?period}'],
  },
  {
    key: 'top',
    main: '{scheme}://{host}{/base*}/top',
    aliases: ['{scheme}://{host}{/base*}/top.rss'],
  },
  { key: 'latest', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const discourse = definePageUrls(pages, {
  hosts,
  checks: pageChecks,
  // An API key and the account it acts as, which a feed of a private category takes.
  tokenParams: ['api_key', 'api_username', 'user_api_key'],
  lenient: { valueCase: ['period'], trailingSlash: true, textCase: true },
})
