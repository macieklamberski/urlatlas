import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['www.nuevosvecinos.com', 'nuevosvecinos.com'] }

const checks = { threadId: digitsRegex }

// A thread opens with any slug or none behind the hyphen, and answers 404 without the hyphen.
const pages = urlRows([
  {
    key: 'thread',
    main: '{scheme}://www.nuevosvecinos.com/{community}/{threadId}-',
    aliases: [
      '{scheme}://www.nuevosvecinos.com/{community}/{threadId}-{slug}',
      '{scheme}://www.nuevosvecinos.com/{community}/mensajerss/{threadId}',
    ],
  },
  {
    key: 'forum',
    main: '{scheme}://www.nuevosvecinos.com/{community}/foro',
    aliases: [
      '{scheme}://www.nuevosvecinos.com/{community}/rssforo',
      '{scheme}://www.nuevosvecinos.com/{community}/rssactividad',
      '{scheme}://www.nuevosvecinos.com/{community}{/tail*}',
    ],
  },
  { key: 'home', main: '{scheme}://www.nuevosvecinos.com' },
])

export const nuevosvecinos = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { valueCase: ['community'], textCase: true, trailingSlash: true },
})
