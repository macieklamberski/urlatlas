import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The loader script `{key}.js` writes the form page in a frame, with the host page's address in
// `origin`.
const embeds = embedRows([
  {
    key: 'form',
    main: 'https://secure.lglforms.com/form_engine/s/{key}',
    aliases: ['https://secure.lglforms.com/form_engine/s/{key}.js'],
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const lglforms = defineEmbedUrls(embeds, embedOptions)
