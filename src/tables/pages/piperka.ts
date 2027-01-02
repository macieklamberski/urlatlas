import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

const pages = urlRows([
  {
    key: 'comic',
    main: '{scheme}://piperka.net/info.html?cid={comicId}',
    aliases: [
      '{scheme}://piperka.net/{page}?cid={comicId}',
      '{scheme}://piperka.net/s/rss/{comicId}',
    ],
  },
])

export const piperka = definePageUrls(pages, { lenient: { trailingSlash: true } })
