import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// A video is named by the account key behind `mdtk` and its id behind `src`, on the generic player
// route, which answers an empty page for an id it does not hold. The player plays with and without
// the trailing slash, its route words are lowercase only, and ultimedia.com answers 301 onto www.
// The retired `/swf/iframe_pub.php` player's ids answer that empty page on the generic player, so
// it reads as nothing. Placement and flag segments behind the id, as `/zone/1/showtitle/1/`, play
// the same video.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.ultimedia.com/deliver/generic/iframe/mdtk/{accountKey}/src/{videoId}/',
    aliases: [
      'https://www.ultimedia.com/deliver/generic/iframe/mdtk/{accountKey}/src/{videoId}{/tail*}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const ultimedia = /* @__PURE__ */ defineTable(embeds, embedOptions)
