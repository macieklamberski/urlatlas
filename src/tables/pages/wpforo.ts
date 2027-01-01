import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// The board sits on a WordPress page an admin picks, as `/community/`, which a caller passes as the
// base. A forum and a topic are named by slug, and their ids are only in the markup.
const pages = urlRows([
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/{forum}/',
    aliases: ['{scheme}://{host}{/base*}/{forum}/paged/{pageNumber}/'],
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/{forum}/{topic}/',
    aliases: ['{scheme}://{host}{/base*}/{forum}/{topic}/paged/{pageNumber}/'],
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/' },
])

export const wpforo = definePageUrls(pages, { lenient: { trailingSlash: true } })
