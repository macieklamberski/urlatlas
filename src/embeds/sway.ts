import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// `sway.com` serves the same player, and `sway.office.com` answers 301 onto `sway.cloud.microsoft`
// with the path kept.
const hosts = { exact: ['sway.cloud.microsoft', 'sway.com', 'sway.office.com'] }

// The embed dialog writes the player as `/s/{id}/embed`. The presentation's page is `/{id}`, and
// `/s/{id}` answers 404. The ids are case-sensitive, and the route words answer in any case.
const embeds = pageRows([
  {
    key: 'presentation',
    main: 'https://sway.cloud.microsoft/s/{id}/embed',
    aliases: ['{scheme}://{host}/s/{id}/embed', '{scheme}://{host}/{id}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const sway = /* @__PURE__ */ defineTable(embeds, embedOptions)
