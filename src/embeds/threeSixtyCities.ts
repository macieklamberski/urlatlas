import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The embed dialog writes `www.360cities.net/embed_iframe/{id}`, and the panorama's page names the
// same panorama. The retired Flash viewer named it in its `pano` flashvar as the panorama's
// `krpano/external_embed/{id}.xml`, which old posts still carry.
const embeds = embedRows([
  {
    key: 'panorama',
    main: 'https://www.360cities.net/embed_iframe/{id}',
    aliases: ['https://www.360cities.net/krpano/external_embed/{id}.xml'],
    page: 'https://www.360cities.net/image/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true },
}

export const threeSixtyCities = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
