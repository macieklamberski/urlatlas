import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// The core template links the install root as `<link rel="start">`, a folder that ends in a
// slash, so a read of that link gives the base its feeds are built under. Every feed is served by
// one script in that folder.
const pages = urlRows([
  {
    key: 'start',
    main: '{scheme}://{host}{/base*}/',
    aliases: ['{scheme}://{host}{/base*}/feed.php'],
  },
])

export const dokuwiki = definePageUrls(pages, {
  // DokuWiki takes a login in the query of any script, `u` the name and `p` the password.
  tokenParams: ['u', 'p'],
})
