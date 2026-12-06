import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// A shared view is `shr…` and its base `app…`, and the server matches both prefixes in that case
// only. An interface page `pag…` and a table `tbl…` take the same routes and are no shared view.
const checks = { baseId: /^app[a-zA-Z\d]+$/, shareId: /^shr[a-zA-Z\d]+$/ }

// The snippet frames a shared view on `/embed/{app}/{shr}`, and older snippets on `/embed/{shr}`,
// which redirects to the first with a base no URL carries. The view's page names the same view and
// refuses framing. The server matches route words in lowercase only, and answers 301 from a
// trailing slash and from www.
const embeds = embedRows([
  {
    key: 'view',
    main: 'https://airtable.com/embed/{shareId}',
    page: 'https://airtable.com/{shareId}',
  },
  {
    key: 'view',
    main: 'https://airtable.com/embed/{baseId}/{shareId}',
    page: 'https://airtable.com/{baseId}/{shareId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const airtable = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
