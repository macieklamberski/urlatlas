import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['observablehq.com', 'www.observablehq.com'] }

// /recent redirects to /public?sort=publish_time and /trending to /public. A collection's live
// address carries a `-` segment.
const pages = urlRows([
  {
    key: 'recent',
    main: '{scheme}://observablehq.com/recent',
    aliases: ['{scheme}://observablehq.com/public?sort=publish_time'],
  },
  {
    key: 'trending',
    main: '{scheme}://observablehq.com/trending',
    aliases: [
      '{scheme}://observablehq.com/public?sort={sort}',
      '{scheme}://observablehq.com/public',
    ],
  },
  {
    key: 'collection',
    main: '{scheme}://observablehq.com/@{owner}/collection/{collection}{/tail*}',
    aliases: ['{scheme}://observablehq.com/@{owner}/-/collection/{collection}{/tail*}'],
  },
  { key: 'user', main: '{scheme}://observablehq.com/@{owner}{/tail*}' },
])

export const observable = definePageUrls(pages, {
  lenient: { trailingSlash: true, textCase: true },
})
