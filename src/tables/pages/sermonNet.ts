import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['sermon.net'] }

// A channel page and its postings sit at /{mediaCentre}/{channel}. A channel's feed names no media
// centre, so it reads as the church page.
const pages = urlRows([
  {
    key: 'church',
    main: '{scheme}://{host}',
    aliases: [
      '{scheme}://{host}/rss',
      '{scheme}://{host}/rss/{channel}',
      '{scheme}://{host}/rss/{channel}/audio',
      '{scheme}://{host}/rss/{channel}/audio_pdf',
      '{scheme}://{host}/rss/{channel}/video',
    ],
    lenient: { trailingSlash: true },
  },
  { key: 'channel', main: '{scheme}://{host}/{mediaCentre}/{channel}{/tail*}' },
  { key: 'church', main: '{scheme}://{host}{/tail*}' },
])

export const sermonNet = definePageUrls(pages, { hosts })
