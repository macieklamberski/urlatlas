import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// The share host serves its own files beside a graphic's page, as `/resources/embed.js`, and no
// id holds a dot.
const checks = { id: dotlessRegex }

// `{kind}` is `visualisation` or `story`. The player answers 403 for a wrong kind or an id that
// does not exist, and the share host answers 301 from `/embed` to the player. The share page
// frames the same player and answers 302 from no trailing slash to one. Both hosts answer 403 to
// a route word in capitals.
const embeds = pageRows([
  {
    key: 'graphic',
    main: 'https://flo.uri.sh/{kind}/{id}/embed',
    aliases: [
      'https://public.flourish.studio/{kind}/{id}/embed',
      'https://public.flourish.studio/{kind}/{id}/',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const flourish = /* @__PURE__ */ defineTable(embeds, embedOptions)
