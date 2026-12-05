import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// `html5-player.libsyn.com` served the player before `play.libsyn.com`, and answers 500 for older
// episodes today.
const playerHosts = { exact: ['play.libsyn.com', 'html5-player.libsyn.com'] }

const checks = { id: digitsRegex }

// The player spells its options as path segments in any order, as `/height/90/theme/custom/`, and
// keeps only where it starts, `time-start/{hh:mm:ss}`.
const embeds = urlRows([
  {
    key: 'episode',
    main: 'https://play.libsyn.com/embed/episode/id/{id}/time-start/{timeStart}/',
    aliases: [
      '{scheme}://{host}/embed/episode/id/{id}/time-start/{timeStart}{/after*}',
      '{scheme}://{host}/embed/episode/id/{id}{/before*}/time-start/{timeStart}',
      '{scheme}://{host}/embed/episode/id/{id}{/before*}/time-start/{timeStart}{/after*}',
    ],
  },
  {
    key: 'episode',
    main: 'https://play.libsyn.com/embed/episode/id/{id}/',
    aliases: ['{scheme}://{host}/embed/episode/id/{id}{/options*}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const libsyn = /* @__PURE__ */ defineTable(embeds, embedOptions)
