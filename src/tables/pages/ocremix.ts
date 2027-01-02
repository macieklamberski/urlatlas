import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['ocremix.org'] }

const pages = urlRows([
  {
    key: 'artist',
    main: '{scheme}://ocremix.org/artist/{artistId}/{slug}',
    aliases: ['{scheme}://ocremix.org/artist/{artistId}/{slug}{/tail*}'],
  },
  {
    key: 'torrents',
    main: '{scheme}://ocremix.org/torrents',
    aliases: ['{scheme}://ocremix.org/torrents/rss'],
  },
  {
    key: 'home',
    main: '{scheme}://ocremix.org/',
    aliases: ['{scheme}://ocremix.org{/tail*}'],
  },
])

export const ocremix = definePageUrls(pages, { lenient: { trailingSlash: true } })
