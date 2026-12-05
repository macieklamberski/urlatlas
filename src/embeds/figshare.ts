import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// An institution's portal, as `wl.figshare.com`, serves the widget route too.
const widgetHosts = { subdomain: ['figshare.com'] }

// The widget answers the same shell for any article id, and the API at
// `api.figshare.com/v2/articles/{id}` names the article. The widget answers 404 from a trailing
// slash and from its route in capitals, and its `http` redirect points at a broken port.
const embeds = pageRows([
  {
    key: 'article',
    main: 'https://widgets.figshare.com/articles/{id}/embed',
    aliases: ['{scheme}://{host}/articles/{id}/embed'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: widgetHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const figshare = /* @__PURE__ */ defineTable(embeds, embedOptions)
