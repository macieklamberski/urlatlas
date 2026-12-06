import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player is `/iframe.php?id={id}`, the `embedUrl` a watch page names. The Flash player's
// `/emd/` and `/emb/` routes answer 301 to the trailer's watch page, which answers 301 from any
// slug to its own. The short host `v.traileraddict.com` took the same id and no longer resolves.
// The route words answer in lowercase only: `/EMD/` answers 301 to `/emd/`, and `/IFRAME.PHP` 404.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://traileraddict.com/iframe.php?id={id}',
    aliases: [
      'https://traileraddict.com/emd/{id}',
      'https://traileraddict.com/emb/{id}',
      'https://traileraddict.com/watch/{id}/{slug}/{kind}',
      'https://v.traileraddict.com/{id}',
    ],
    page: 'https://traileraddict.com/watch/{id}',
  },
])

// An embed keeps no parameter and no fragment its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true },
}

export const traileraddict = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
