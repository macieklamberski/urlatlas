import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// A shared view is `shr…`, an interface page `pag…` and their base `app…`, and the server matches
// each prefix in that case only. A table `tbl…` takes the same routes and is neither.
const checks = {
  baseId: /^app[a-zA-Z\d]+$/,
  interfaceId: /^pag[a-zA-Z\d]+$/,
  shareId: /^shr[a-zA-Z\d]+$/,
}

// The snippet frames a shared view on `/embed/{app}/{shr}`, and older snippets on `/embed/{shr}`,
// which redirects to the first with a base no URL carries. An interface frames only its form, on
// `/embed/{app}/{pag}/form`, while the bare interface answers 404. Each page names the same item
// and refuses framing. The server matches route words in lowercase only, and answers 301 from a
// trailing slash and from www.
const embeds = embedRows([
  {
    key: 'view',
    main: 'https://airtable.com/embed/{baseId}/{shareId}',
    page: { main: 'https://airtable.com/{baseId}/{shareId}' },
  },
  {
    key: 'view',
    main: 'https://airtable.com/embed/{shareId}',
    page: { main: 'https://airtable.com/{shareId}' },
  },
  {
    key: 'form',
    main: 'https://airtable.com/embed/{baseId}/{interfaceId}/form',
    page: { main: 'https://airtable.com/{baseId}/{interfaceId}/form' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const airtable = defineEmbedUrls(embeds, embedOptions)
