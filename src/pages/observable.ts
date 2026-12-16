import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['observablehq.com', 'www.observablehq.com'] }

// /recent redirects to /public?sort=publish_time and /trending to /public. A collection's live
// address carries a `-` segment.
const pages = urlRows([
  {
    key: 'recent',
    main: 'https://observablehq.com/recent',
    aliases: ['https://observablehq.com/public?sort=publish_time'],
  },
  {
    key: 'trending',
    main: 'https://observablehq.com/trending',
    aliases: ['https://observablehq.com/public?sort={sort}', 'https://observablehq.com/public'],
  },
  {
    key: 'collection',
    main: 'https://observablehq.com/@{owner}/collection/{collection}{/tail*}',
    aliases: ['https://observablehq.com/@{owner}/-/collection/{collection}{/tail*}'],
  },
  { key: 'user', main: 'https://observablehq.com/@{owner}{/tail*}' },
])

export const observable = definePageUrls(pages, {
  lenient: { trailingSlash: true, textCase: true },
})
