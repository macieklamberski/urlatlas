import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

const pages = urlRows([
  {
    key: 'list',
    main: '{scheme}://www.freelists.org/list/{list}',
    aliases: [
      '{scheme}://www.freelists.org/archive/{list}{/tail*}',
      '{scheme}://www.freelists.org/post/{list}{/tail*}',
      '{scheme}://www.freelists.org/webpage/{list}',
      '{scheme}://www.freelists.org/feed/{list}',
    ],
  },
])

export const freelists = definePageUrls(pages, {
  lenient: { textCase: true, trailingSlash: true },
})
