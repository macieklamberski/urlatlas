import { isLocaleOrRegion } from 'trousse'
import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// The locale tells a localized route from a bare one, and an activity id is hex, which keeps
// `/embed/play/` from reading as one.
const checks = { locale: isLocaleOrRegion, id: hexRegex }

// The player is `/embed/{id}`, and a locale in front sets the language of its buttons. The older
// share code framed `/embed/play/{idStart}/{idEnd}/{check}`, where the first two numbers are the
// activity and the third a check the server validates, so it plays only as written and serves no
// locale. An id with a query glued on by an ampersand names the same activity. `templateId` picks
// the game the activity is played as, over the one the activity stores.
const embeds = pageRows([
  {
    key: 'activity',
    main: 'https://wordwall.net/embed/play/{idStart}/{idEnd}/{check}{?templateId}',
  },
  {
    key: 'activity',
    main: 'https://wordwall.net/{locale}/embed/{id}{?templateId}',
  },
  {
    key: 'activity',
    main: 'https://wordwall.net/embed/{id}{?templateId}',
    aliases: ['https://wordwall.net/embed/{id}&{rest}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const wordwall = /* @__PURE__ */ defineTable(embeds, embedOptions)
