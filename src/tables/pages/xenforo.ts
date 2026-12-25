import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A hosted XenForo board sits on a subdomain of one of these domains.
// See: https://xenforo.com/purchase/xenforo-details.
export const hosts = { tenant: ['community.forum', 'xenforo.cloud', 'xenforo-hosting.com'] }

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

export const xenforo = definePageUrls(pages, { hosts, lenient: { textCase: true } })
