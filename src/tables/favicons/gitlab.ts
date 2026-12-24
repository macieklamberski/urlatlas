import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'
import { hosts } from '../pages/gitlab.js'

// The users API answers a list of one user, and the groups API one group.
const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://{host}/api/v4/users?username={namespace}',
    isBuildOnly: true,
    variant: 'user',
    pointers: ['/0/avatar_url'],
  },
  {
    key: 'api',
    main: '{scheme}://{host}/api/v4/groups/{namespace}',
    isBuildOnly: true,
    variant: 'group',
    pointers: ['/avatar_url'],
  },
])

/** @deprecated Use `gitlab` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const gitlab = defineFaviconUrls('gitlab', favicons, { hosts })
