import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['mysoundwise.com', 'app.mysoundwise.com'] }

const pages = urlRows([
  {
    key: 'soundcast',
    main: '{scheme}://mysoundwise.com/soundcasts/{soundcastId}',
    aliases: [
      '{scheme}://app.mysoundwise.com/soundcasts/{soundcastId}',
      '{scheme}://app.mysoundwise.com/rss/{soundcastId}',
      '{scheme}://mysoundwise.com/rss/{soundcastId}',
    ],
  },
])

export const soundwise = definePageUrls(pages, { lenient: { trailingSlash: true } })
