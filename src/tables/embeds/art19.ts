import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { hosts } from '../pages/art19.js'

// The player answers on www as on the apex, with a trailing slash or without, and drops any
// layout or theme in the query. It matches the route words in lowercase only, and old posts carry
// them in capitals, so the main URL writes them in lowercase. A show is its slug, matched in its
// case only, or its uuid, matched in any case, and the episode uuid is matched in any case. An
// episode's and a show's page name the same episode and show, and refuse framing.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://art19.com/shows/{show}/episodes/{episode}/embed',
    aliases: [
      '{scheme}://{host}/shows/{show}/episodes/{episode}/embed',
      '{scheme}://{host}/shows/{show}/episodes/{episode}',
    ],
    page: { main: 'https://art19.com/shows/{show}/episodes/{episode}' },
  },
  {
    key: 'show',
    main: 'https://art19.com/shows/{show}/embed',
    aliases: ['{scheme}://{host}/shows/{show}/embed', '{scheme}://{host}/shows/{show}'],
    page: { main: 'https://art19.com/shows/{show}' },
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const art19 = defineEmbedUrls(embeds, embedOptions)
