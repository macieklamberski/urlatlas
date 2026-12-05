import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// zen.ai answers 301 for every path onto zencastr.com, and `www` on both onto the apex.
const playerHosts = { exact: ['zencastr.com', 'zen.ai'] }

// The episode page `/z/{episodeId}` names the same episode as the player.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://zencastr.com/embed/{episodeId}',
    aliases: ['{scheme}://{host}/embed/{episodeId}', '{scheme}://{host}/z/{episodeId}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const zencastr = /* @__PURE__ */ defineTable(embeds, embedOptions)
