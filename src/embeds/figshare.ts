import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// An institution's portal, as `wl.figshare.com`, serves the widget route too.
const widgetHosts = { subdomain: ['figshare.com'] }

// An article id and its version are digits, which tells the article page
// `/articles/{slug}/{id}/{version}` from `/articles/{type}/{slug}/{id}`.
const checks = { id: digitsRegex, version: digitsRegex }

// The widget answers the same shell for any article id, and the API at
// `api.figshare.com/v2/articles/{id}` names the article. The widget answers 404 from a trailing
// slash and from its route in capitals, and its `http` redirect points at a broken port. The
// article's page names the same id behind its slug, under an item type since 2020, and a version
// after it.
const embeds = urlRows([
  {
    key: 'article',
    main: 'https://widgets.figshare.com/articles/{id}/embed',
    aliases: [
      '{scheme}://{host}/articles/{id}/embed',
      '{scheme}://{host}/articles/{slug}/{id}/{version}',
      '{scheme}://{host}/articles/{type}/{slug}/{id}/{version}',
      '{scheme}://{host}/articles/{type}/{slug}/{id}',
      '{scheme}://{host}/articles/{slug}/{id}',
    ],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: widgetHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const figshare = /* @__PURE__ */ defineTable(embeds, embedOptions)
