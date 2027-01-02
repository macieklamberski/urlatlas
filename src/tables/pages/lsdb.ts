import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['lsdb.eu', 'lsdb.nl'] }

export const checks = { eventId: digitsRegex, artistId: digitsRegex }

const pages = urlRows([
  {
    key: 'event',
    main: '{scheme}://lsdb.eu/events/view/{eventId}',
    aliases: [
      '{scheme}://{host}/events/view/{eventId}.rss',
      '{scheme}://{host}/events/view/{eventId}{/tail*}',
    ],
  },
  {
    key: 'artist',
    main: '{scheme}://lsdb.eu/artists/view/{artistId}',
    aliases: [
      '{scheme}://{host}/artists/view/{artistId}.rss',
      '{scheme}://{host}/artists/view/{artistId}{/tail*}',
    ],
  },
  {
    key: 'livesets',
    main: '{scheme}://lsdb.eu/livesets',
    aliases: ['{scheme}://{host}/livesets.rss', '{scheme}://{host}/livesets'],
  },
])

export const lsdb = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
