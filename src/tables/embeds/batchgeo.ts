import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// Every language host, as `es.` and `jp.`, serves the same maps with its own words around them.
const hosts = { subdomain: ['batchgeo.com'] }

// The embed code frames the map's own page, and `/map/kml/{mapId}` is the same map as a file.
// `www` redirects to the apex, so its row sits above the one that keeps the host.
const embeds = embedRows([
  {
    key: 'map',
    main: 'https://batchgeo.com/map/{mapId}',
    aliases: [
      'https://batchgeo.com/map/kml/{mapId}',
      'https://batchgeo.com/map/{mapId}{/tail*}',
      'https://www.batchgeo.com/map/{mapId}{/tail*}',
    ],
    page: { main: 'https://batchgeo.com/map/{mapId}' },
  },
  {
    key: 'map',
    main: 'https://{host}/map/{mapId}',
    aliases: ['{scheme}://{host}/map/kml/{mapId}', '{scheme}://{host}/map/{mapId}{/tail*}'],
    page: { main: 'https://{host}/map/{mapId}' },
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const batchgeo = defineEmbedUrls(embeds, embedOptions)
