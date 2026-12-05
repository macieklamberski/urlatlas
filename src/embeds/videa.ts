import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player and the retired Flash player match their route in its case only, and answer 404 with
// a trailing slash. `start` is the position the player starts at. The Flash player's `v` plays on
// the current player. A video's page ends in its id after the slug, with or without the category
// in front, and any category or slug answers 301 onto the video's own page.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://videa.hu/player?v={id}{&start}',
    aliases: [
      'https://videa.hu/flvplayer.swf?v={id}{&start}',
      'https://videa.hu/videok/{category}/{slug}-{id}',
      'https://videa.hu/videok/{slug}-{id}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true },
}

export const videa = /* @__PURE__ */ defineTable(embeds, embedOptions)
