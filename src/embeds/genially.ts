import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// A creation id is hex, which refuses a site page such as `genially.com/pricing`.
const checks = { id: hexRegex }

// Genially's oEmbed writes the player on `view.genially.com`, which answers 301 from its slugged
// share link. The retired `view.genial.ly` host, `genially.com/{id}` and the retired
// `/View/Index/{id}` route on `genial.ly` and `genially.com` answer 301 onto the player.
// `genially.com/view/{id}` answers 404, while the same id plays on the player.
const embeds = pageRows([
  {
    key: 'creation',
    main: 'https://view.genially.com/{id}',
    aliases: [
      'https://view.genially.com/{id}/{slug}',
      'https://view.genial.ly/{id}',
      'https://genially.com/View/Index/{id}',
      'https://www.genial.ly/View/Index/{id}',
      'https://genially.com/view/{id}',
      'https://genially.com/{id}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const genially = /* @__PURE__ */ defineTable(embeds, embedOptions)
