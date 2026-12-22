import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// The default layout prints the `custom_css` stylesheet at the install's root, so its URL gives the
// root every page of the install is read under. A place page is `/place/{id}/{name}`.
const pages = urlRows([
  { key: 'stylesheet', main: '{scheme}://{host}{/base*}/custom_css' },
  { key: 'script', main: '{scheme}://{host}{/base*}/gancio-events.es.js' },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/tag/{tag}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/feed/rss/tag/{tag}{/tail*}'],
  },
  {
    key: 'place',
    main: '{scheme}://{host}{/base*}/place/{place}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/feed/rss/place/{place}{/tail*}'],
  },
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/collection/{collection}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/feed/rss/collection/{collection}{/tail*}'],
  },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const gancio = definePageUrls(pages, { lenient: { textCase: true } })
