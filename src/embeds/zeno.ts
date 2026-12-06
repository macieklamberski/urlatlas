import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// www.zeno.fm answers 301 for every path onto zeno.fm.
const embedHosts = { exact: ['zeno.fm'] }

// The widget loads the station by its slug, case included. The station page names the same
// station.
const embeds = embedRows([
  {
    key: 'station',
    main: 'https://zeno.fm/player/{station}',
    aliases: ['{scheme}://{host}/player/{station}', '{scheme}://{host}/radio/{station}/'],
    page: 'https://zeno.fm/radio/{station}/',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const zeno = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
