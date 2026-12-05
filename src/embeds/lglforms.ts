import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The loader script `{key}.js` writes the form page in a frame, with the host page's address in
// `origin`.
const embeds = pageRows([
  {
    key: 'form',
    main: 'https://secure.lglforms.com/form_engine/s/{key}',
    aliases: ['https://secure.lglforms.com/form_engine/s/{key}.js'],
  },
])

// A form keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const lglforms = /* @__PURE__ */ defineTable(embeds, embedOptions)
