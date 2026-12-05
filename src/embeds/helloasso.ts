import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// A donation, membership, ticketing or shop form. Its widget is `widget` or a `widget-` variant
// such as `widget-bouton` or `widget-vignette-horizontale`, and every variant names the full
// form, as does the form page without the widget segment.
const embeds = pageRows([
  {
    key: 'form',
    main: 'https://www.helloasso.com/associations/{org}/{kind}/{slug}/widget',
    aliases: [
      'https://www.helloasso.com/associations/{org}/{kind}/{slug}/widget-{variant}',
      'https://www.helloasso.com/associations/{org}/{kind}/{slug}',
    ],
  },
])

// A form keeps no parameter its rows do not name.
const embedOptions = { isQueryKept: false }

export const helloasso = /* @__PURE__ */ defineTable(embeds, embedOptions)
