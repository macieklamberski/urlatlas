import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// www.zeno.fm answers 301 for every path onto zeno.fm.
const playerHosts = { exact: ['zeno.fm'] }

// The widget loads the station by its slug, case included. The station page names the same
// station.
const embeds = pageRows([
  {
    key: 'station',
    main: 'https://zeno.fm/player/{station}',
    aliases: ['{scheme}://{host}/player/{station}', '{scheme}://{host}/radio/{station}/'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const zeno = /* @__PURE__ */ defineTable(embeds, embedOptions)
