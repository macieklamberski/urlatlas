import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The pickup page is the one frameable player, and builds the scene from `scid` and its key
// `chsm`: the scene endpoint answers "Scene does not exist" for a wrong key. The older
// `/pickup.php` answers 302 to the pickup page. The route words answer in any case.
// The retired Flash player on either oddcast host names the scene in its `doc` URL.
const embeds = urlRows([
  {
    key: 'scene',
    main: 'https://www.voki.com/site/pickup?scid={scid}&chsm={chsm}',
    aliases: [
      'https://www.voki.com/pickup.php?scid={scid}&chsm={chsm}',
      'http://vhss-d.oddcast.com/vhss_editors/voki_player.swf?doc=http://vhss-d.oddcast.com/php/vhss_editors/getvoki/chsm={chsm}%26sc={scid}',
      'http://vhss-a.oddcast.com/vhss_editors/voki_player.swf?doc=http://vhss-d.oddcast.com/php/vhss_editors/getvoki/chsm={chsm}%26sc={scid}',
    ],
  },
])

// A scene keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const voki = /* @__PURE__ */ defineTable(embeds, embedOptions)
