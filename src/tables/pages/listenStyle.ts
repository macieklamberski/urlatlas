import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['listen.style', 'rss.listen.style'] }

const pages = urlRows([
  {
    key: 'show',
    main: '{scheme}://listen.style/p/{show}',
    aliases: [
      '{scheme}://listen.style/p/{show}{/tail*}',
      '{scheme}://rss.listen.style/p/{show}{/tail*}',
    ],
  },
])

export const listenStyle = definePageUrls(pages, {
  lenient: { valueCase: ['show'] },
})
