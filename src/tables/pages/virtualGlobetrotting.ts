import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['virtualglobetrotting.com'] }

const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://virtualglobetrotting.com/category/{section}/{category}/',
    aliases: [
      '{scheme}://virtualglobetrotting.com/category/{section}/{category}/rss.xml',
      '{scheme}://virtualglobetrotting.com/category/{section}/{category}{/tail*}',
    ],
  },
  {
    key: 'country',
    main: '{scheme}://virtualglobetrotting.com/countries/{country}/',
    aliases: [
      '{scheme}://virtualglobetrotting.com/countries/{country}/rss.xml',
      '{scheme}://virtualglobetrotting.com/countries/{country}{/tail*}',
    ],
  },
  {
    key: 'state',
    main: '{scheme}://virtualglobetrotting.com/states/{state}/',
    aliases: [
      '{scheme}://virtualglobetrotting.com/states/{state}/rss.xml',
      '{scheme}://virtualglobetrotting.com/states/{state}{/tail*}',
    ],
  },
  {
    key: 'forum',
    main: '{scheme}://virtualglobetrotting.com/forums/',
    aliases: [
      '{scheme}://virtualglobetrotting.com/forums.xml',
      '{scheme}://virtualglobetrotting.com/forums{/tail*}',
    ],
  },
  { key: 'home', main: '{scheme}://virtualglobetrotting.com{/tail*}' },
])

export const virtualGlobetrotting = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true },
})
