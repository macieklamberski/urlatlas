import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.docswell.com'] }

const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://www.docswell.com/user/{user}',
    aliases: [
      '{scheme}://www.docswell.com/user/{user}{/tail*}',
      '{scheme}://www.docswell.com/s/{user}{/tail*}',
    ],
  },
  {
    key: 'latest',
    main: '{scheme}://www.docswell.com/latest',
    aliases: ['{scheme}://www.docswell.com/feed/latest'],
  },
  { key: 'home', main: '{scheme}://www.docswell.com/' },
])

export const docswell = definePageUrls(pages, {
  lenient: { trailingSlash: true, valueCase: ['user'] },
})
