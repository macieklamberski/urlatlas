import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['ning.com'] }

// A network sits on a Ning host or on its own domain, so its pages are read under the origin.
const pages = urlRows([
  { key: 'topic', main: '{scheme}://{host}/group/{group}/forum/topics/{topic}' },
  { key: 'topic', main: '{scheme}://{host}/forum/topics/{topic}' },
  { key: 'group', main: '{scheme}://{host}/group/{group}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const ning = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
