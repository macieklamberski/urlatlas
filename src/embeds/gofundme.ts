import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The apex answers 301 to www.
const embedHosts = { exact: ['gofundme.com', 'www.gofundme.com'] }

// The share dialog writes `/f/{slug}/widget/{size}` with large, medium or small, and every size
// frames the same campaign, as any other word there does. The campaign page names the campaign
// too, as does any page under it, such as `/donate`. The widget answers 301 from a trailing
// slash, and 404 to a route word in another case.
const embeds = urlRows([
  {
    key: 'campaign',
    main: 'https://www.gofundme.com/f/{slug}/widget/large',
    aliases: ['{scheme}://{host}/f/{slug}/widget/{size}', '{scheme}://{host}/f/{slug}{/tail*}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { ampersandEntity: true, trailingSlash: true },
}

export const gofundme = /* @__PURE__ */ defineTable(embeds, embedOptions)
