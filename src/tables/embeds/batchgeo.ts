import { isLocaleOrRegion } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The Japanese and Chinese hosts are `jp.` and `cn.`, which are regions and not languages.
const checks = { language: isLocaleOrRegion }

// The embed code frames the map's own page, and `/map/kml/{mapId}` is the same map as a file. A
// language host serves every map with the interface in its language, and `www` redirects to the
// apex.
const embeds = embedRows([
  {
    key: 'map',
    main: 'https://{language}.batchgeo.com/map/{mapId}',
    aliases: [
      'https://{language}.batchgeo.com/map/kml/{mapId}{/tail*}',
      'https://{language}.batchgeo.com/map/{mapId}{/tail*}',
    ],
    page: { main: 'https://{language}.batchgeo.com/map/{mapId}' },
  },
  {
    key: 'map',
    main: 'https://batchgeo.com/map/{mapId}',
    aliases: [
      'https://batchgeo.com/map/kml/{mapId}{/tail*}',
      'https://batchgeo.com/map/{mapId}{/tail*}',
      'https://www.batchgeo.com/map/kml/{mapId}{/tail*}',
      'https://www.batchgeo.com/map/{mapId}{/tail*}',
    ],
    page: { main: 'https://batchgeo.com/map/{mapId}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const batchgeo = defineEmbedUrls(embeds, embedOptions)
