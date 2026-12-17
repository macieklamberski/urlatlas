import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

export const hosts = { exact: ['lobste.rs'] }

// Tags are letters, digits, underscores and hyphens, joined by commas.
const tagsRegex = /^[\w,-]+$/
// A top period is a count and a unit, as 1d, 2w, 3m or 1y.
const periodRegex = /^\d+[dwmy]$/i

// A comma joins several tags, as /t/{tag1},{tag2}. A page the rows above refuse reads as the home
// page.
const pages = urlRows([
  { key: 'tag', main: '{scheme}://{host}/t/{tags}{/tail*}', checks: { tags: tagsRegex } },
  { key: 'domain', main: '{scheme}://{host}/domains/{domain}{/tail*}' },
  {
    key: 'user',
    main: '{scheme}://{host}/~{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
  {
    key: 'top',
    main: '{scheme}://{host}/top',
    aliases: ['{scheme}://{host}/top/{period}'],
    checks: { period: periodRegex },
  },
  { key: 'newest', main: '{scheme}://{host}/newest' },
  { key: 'comments', main: '{scheme}://{host}/comments' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const lobsters = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
