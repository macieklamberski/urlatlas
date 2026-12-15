import { hosts } from '../platforms/gitlab.js'
import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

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

/** @deprecated Use the `gitlab` table of `urlatlas/icons`. */
export const gitlab = defineFaviconUrls('gitlab', favicons, { hosts })
