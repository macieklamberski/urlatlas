import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['theoldreader.com'] }

const pages = urlRows([
  {
    key: 'profile',
    main: '{scheme}://theoldreader.com/profile/{userId}',
    aliases: [
      '{scheme}://theoldreader.com/profile/{userId}.rss',
      '{scheme}://theoldreader.com/profile/{userId}{/tail*}',
    ],
  },
])

export const theOldReader = definePageUrls(pages, { lenient: { trailingSlash: true } })
