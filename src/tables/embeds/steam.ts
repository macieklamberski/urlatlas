import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A purchase option is digits, as an app id is.
const checks = { appId: digitsRegex, subId: digitsRegex }

// The store widget is `/widget/{appId}/`, with a purchase option of the app after it. An app's
// page names the same app. The widget's `t` prints the text a post gives in place of the game's
// own blurb, so the main URL keeps it.
const embeds = embedRows([
  {
    key: 'app',
    main: 'https://store.steampowered.com/widget/{appId}/{subId}/{?t}',
    page: { main: 'https://store.steampowered.com/app/{appId}/' },
  },
  {
    key: 'app',
    main: 'https://store.steampowered.com/widget/{appId}/{?t}',
    aliases: ['https://store.steampowered.com/app/{appId}/{slug}/'],
    page: { main: 'https://store.steampowered.com/app/{appId}/' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const steam = defineEmbedUrls(embeds, embedOptions)
