import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['audiomack.com'] }

const pages = urlRows([
  {
    key: 'artist',
    main: '{scheme}://audiomack.com/{artist}',
    aliases: [
      '{scheme}://audiomack.com/rss/{artist}/podcast.rss',
      '{scheme}://audiomack.com/artist/{artist}{/tail*}',
      '{scheme}://audiomack.com/song/{artist}{/tail*}',
      '{scheme}://audiomack.com/album/{artist}{/tail*}',
      '{scheme}://audiomack.com/playlist/{artist}{/tail*}',
      '{scheme}://audiomack.com/embed/song/{artist}{/tail*}',
      '{scheme}://audiomack.com/embed/album/{artist}{/tail*}',
      '{scheme}://audiomack.com/embed/playlist/{artist}{/tail*}',
      '{scheme}://audiomack.com/embed/{artist}{/tail*}',
      '{scheme}://audiomack.com/{artist}{/tail*}',
    ],
  },
])

export const audiomack = definePageUrls(pages, {
  hosts,
  lenient: { valueCase: ['artist'], trailingSlash: true },
})
