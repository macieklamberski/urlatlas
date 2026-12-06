import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// `sway.com` serves the same embed, and `sway.office.com` answers 301 onto `sway.cloud.microsoft`
// with the path kept.
const hosts = { exact: ['sway.cloud.microsoft', 'sway.com', 'sway.office.com'] }

// The embed dialog writes the embed as `/s/{id}/embed`. The presentation's page is `/{id}`, and
// `/s/{id}` answers 404. The ids are case-sensitive, and the route words answer in any case.
const embeds = embedRows([
  {
    key: 'presentation',
    main: 'https://sway.cloud.microsoft/s/{id}/embed',
    aliases: ['{scheme}://{host}/s/{id}/embed', '{scheme}://{host}/{id}'],
    page: 'https://sway.cloud.microsoft/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const sway = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
