import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The apex answers 301 onto `www`.
const embedHosts = { exact: ['www.radioradicale.it'] }

// The first and last playlist item, the speech, and the start and end second, which the player's
// script reads from its query.
const playbackQuery = '{?f,i,p,s,t}'

// The player and the recording's page answer 301 onto the same path with the recording's slug
// after the id, fold the case of the route words and serve the same player with a trailing
// slash. The retired Flash player named the recording through its Flowplayer config,
// `/scheda/embedcfg/{id}/{clip}`.
const embeds = embedRows([
  {
    key: 'recording',
    main: `https://www.radioradicale.it/scheda/{id}/iframe${playbackQuery}`,
    aliases: [
      `{scheme}://{host}/scheda/{id}/iframe${playbackQuery}`,
      `{scheme}://{host}/scheda/{id}/{slug}/iframe${playbackQuery}`,
      '{scheme}://{host}/scheda/embedcfg/{id}/{clip}',
      '{scheme}://{host}/scheda/{id}/{slug}',
      '{scheme}://{host}/scheda/{id}',
    ],
    page: { main: 'https://www.radioradicale.it/scheda/{id}' },
  },
  // The retired Flash player names the recording's Flowplayer config in `config=`.
  { key: 'recording', main: 'https://{host}/swf/fp/{player}{?config}', unwrap: 'config' },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const radioradicale = defineEmbedUrls(embeds, embedOptions)
