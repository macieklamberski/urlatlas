import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

export const hosts = { tenant: ['bubblelife.com'] }

// A library id is digits, so a word in its place is no feed of the platform. A community is named
// in letters, digits and underscores.
export const checks = { id: digitsRegex, community: wordRegex }

// A library page links its RSS info page in the footer only when the library exists. A community
// is served in any letter case, and its pages link it in lowercase.
const pages = urlRows([
  {
    key: 'library-rssinfo',
    main: '{scheme}://{host}/community/{community}/library/{id}/type/rssinfo',
  },
  { key: 'library', main: '{scheme}://{host}/community/{community}/library/{id}{/tail*}' },
  { key: 'community', main: '{scheme}://{host}/community/{community}{/tail*}' },
])

export const bubblelife = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { valueCase: ['community'], textCase: true, trailingSlash: true },
  isWwwTenant: true,
})
