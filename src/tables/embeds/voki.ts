import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The pickup page is the one frameable player, and builds the scene from `scid` and its key
// `chsm`: the scene endpoint answers "Scene does not exist" for a wrong key. The older
// `/pickup.php` answers 302 to the pickup page. The route words answer in any case. The scene's
// document on vhss-d.oddcast.com names the scene in its last segment.
const embeds = embedRows([
  {
    key: 'scene',
    main: 'https://www.voki.com/site/pickup?scid={scid}&chsm={chsm}',
    aliases: [
      'https://www.voki.com/pickup.php?scid={scid}&chsm={chsm}',
      'http://vhss-d.oddcast.com/php/vhss_editors/getvoki/chsm={chsm}&sc={scid}',
    ],
  },
  // The retired Flash player on either oddcast host holds the URL of the scene's document in `doc`.
  {
    key: 'scene',
    main: 'http://vhss-d.oddcast.com/vhss_editors/voki_player.swf{?doc}',
    aliases: ['http://vhss-a.oddcast.com/vhss_editors/voki_player.swf{?doc}'],
    unwrap: 'doc',
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const voki = defineEmbedUrls(embeds, embedOptions)
