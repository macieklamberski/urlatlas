import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// zen.ai answers 301 for every path onto zencastr.com, and `www` on both onto the apex.
const embedHosts = { exact: ['zencastr.com', 'zen.ai'] }

// The episode page `/z/{episodeId}` names the same episode as the player.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://zencastr.com/embed/{episodeId}',
    aliases: ['{scheme}://{host}/embed/{episodeId}', '{scheme}://{host}/z/{episodeId}'],
    page: 'https://zencastr.com/z/{episodeId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const zencastr = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
