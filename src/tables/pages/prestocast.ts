import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['prestocast.com'] }

const pages = urlRows([
  {
    key: 'podcast',
    main: '{scheme}://prestocast.com/{username}',
    aliases: [
      '{scheme}://prestocast.com/{username}/feed',
      '{scheme}://prestocast.com/{username}{/tail*}',
    ],
  },
  { key: 'home', main: '{scheme}://prestocast.com' },
])

export const prestocast = definePageUrls(pages, {
  hosts,
  lenient: { valueCase: ['username'], trailingSlash: true },
})
