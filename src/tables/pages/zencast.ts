import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['media.zencast.fm'], tenant: ['zencast.website'] }

const pages = urlRows([
  {
    key: 'podcast',
    main: '{scheme}://{slug}.zencast.website/',
    aliases: [
      '{scheme}://{slug}.zencast.website{/tail*}',
      '{scheme}://media.zencast.fm/{slug}{/tail*}',
    ],
  },
])

export const zencast = definePageUrls(pages, {
  lenient: { valueCase: ['slug'] },
})
