import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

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

// The indexes of Plone's search form and its order. A name can carry its type, as `Subject:list`.
const queryParamsRegex =
  /^(?:SearchableText|Title|Description|Subject|Creator|Type|portal_type|review_state|path|created|modified|effective|sort_on|sort_order|sort_limit|b_start|b_size)(?::\w+)*$/i

export const plone = definePageUrls(pages, {
  queryParams: queryParamsRegex,
  lenient: { textCase: true, trailingSlash: true },
})
