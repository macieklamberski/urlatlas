import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The apex redirects onto www.
const hosts = { exact: ['www.zeemaps.com', 'zeemaps.com'] }

// `group` is the map's number. The publish dialog frames it on `/pub`, where `x`, `y` and `z` set
// the longitude, latitude and zoom the map opens at. The view-only page is `/view`, the editable
// one `/map` and the phone one `/mobile`.
const embeds = embedRows([
  {
    key: 'map',
    main: 'https://www.zeemaps.com/pub?group={group}{&x,y,z}',
    aliases: ['{scheme}://{host}/pub?group={group}{&x,y,z}'],
    page: {
      main: 'https://www.zeemaps.com/view?group={group}{&x,y,z}',
      aliases: [
        '{scheme}://{host}/map{/tail*}?group={group}{&x,y,z}',
        '{scheme}://{host}/mobile?group={group}',
      ],
    },
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { ampersandEntity: true, textCase: true, trailingSlash: true },
}

export const zeemaps = defineEmbedUrls(embeds, embedOptions)
