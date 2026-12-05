import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A purchase option is digits, as an app id is.
const checks = { appId: digitsRegex, subId: digitsRegex }

// The store widget is `/widget/{appId}/`, with a purchase option of the app after it. An app's
// page names the same app. The widget's `t` prints the text a post gives in place of the game's
// own blurb, and a player keeps no parameter.
const embeds = urlRows([
  { key: 'app', main: 'https://store.steampowered.com/widget/{appId}/{subId}/' },
  {
    key: 'app',
    main: 'https://store.steampowered.com/widget/{appId}/',
    aliases: [
      'https://store.steampowered.com/app/{appId}/',
      'https://store.steampowered.com/app/{appId}/{slug}/',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const steam = /* @__PURE__ */ defineTable(embeds, embedOptions)
