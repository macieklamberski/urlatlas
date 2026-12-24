import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A forum path is its slug and its numeric id, as `general.2`.
const forumPathRegex = /^.+\.\d+$/

// XF2 serves a forum at `/f/{slug.id}` or, on the default route, `/forums/{slug.id}`, under the
// path the board is mounted under, as `/community`. The route is the row's variant.
const pages = urlRows([
  {
    key: 'forum',
    variant: 'forums',
    main: '{scheme}://{host}{/base*}/forums/{forumPath}{/tail*}',
    checks: { forumPath: forumPathRegex },
  },
  {
    key: 'forum',
    variant: 'f',
    main: '{scheme}://{host}{/base*}/f/{forumPath}{/tail*}',
    checks: { forumPath: forumPathRegex },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const xenforo = definePageUrls(pages, { lenient: { textCase: true } })
