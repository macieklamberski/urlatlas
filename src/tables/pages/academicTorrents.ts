import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['academictorrents.com'] }

const pages = urlRows([
  {
    key: 'collection',
    main: '{scheme}://academictorrents.com/collection/{collection}',
    aliases: [
      '{scheme}://academictorrents.com/collection/{collection}.xml',
      '{scheme}://academictorrents.com/collection/{collection}.csv',
      '{scheme}://academictorrents.com/collection/{collection}{/tail*}',
    ],
  },
  { key: 'home', main: '{scheme}://academictorrents.com{/tail*}' },
])

export const academicTorrents = definePageUrls(pages, {
  hosts,
  lenient: { valueCase: ['collection'], trailingSlash: true },
})
