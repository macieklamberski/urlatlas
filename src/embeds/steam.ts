import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A purchase option is digits, as an app id is.
const checks = { appId: digitsRegex, subId: digitsRegex }

// The store widget is `/widget/{appId}/`, with a purchase option of the app after it. An app's
// page names the same app. The widget's `t` prints the text a post gives in place of the game's
// own blurb, and an embed keeps no parameter.
const embeds = embedRows([
  {
    key: 'app',
    main: 'https://store.steampowered.com/widget/{appId}/{subId}/',
    page: 'https://store.steampowered.com/app/{appId}/',
  },
  {
    key: 'app',
    main: 'https://store.steampowered.com/widget/{appId}/',
    aliases: ['https://store.steampowered.com/app/{appId}/{slug}/'],
    page: 'https://store.steampowered.com/app/{appId}/',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const steam = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
