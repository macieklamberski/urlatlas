import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// The search page sits under the portal root, at `search` or the view name `@@search`, and its
// query is the search feed's. The site page is the portal root itself.
const pages = urlRows([
  {
    key: 'search',
    main: '{scheme}://{host}{/base*}/search{?query*}',
    aliases: [
      '{scheme}://{host}{/base*}/@@search{?query*}',
      '{scheme}://{host}{/base*}/search_rss{?query*}',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}',
    aliases: [
      '{scheme}://{host}{/base*}/RSS',
      '{scheme}://{host}{/base*}/rss.xml',
      '{scheme}://{host}{/base*}/atom.xml',
    ],
  },
])

export const plone = definePageUrls(pages, { lenient: { textCase: true, trailingSlash: true } })
