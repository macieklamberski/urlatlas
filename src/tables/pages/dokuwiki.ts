import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// The core template links the install root as `<link rel="start">`, a folder that ends in a
// slash, so a read of that link gives the base its feeds are built under. Every feed is served by
// one script in that folder.
const pages = urlRows([
  // A page without a rewritten URL is named in `id`, on `doku.php`.
  { key: 'start', main: '{scheme}://{host}{/base*}/?id={page}' },
  {
    key: 'start',
    main: '{scheme}://{host}{/base*}/',
    aliases: ['{scheme}://{host}{/base*}/feed.php'],
  },
])

export const dokuwiki = definePageUrls(pages)
