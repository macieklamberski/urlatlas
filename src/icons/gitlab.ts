import { hosts } from '../platforms/gitlab.js'
import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// A namespace is a user or a group. The users API answers a list of one user, and the groups API
// one group.
const icons = iconRows([
  {
    key: 'namespace',
    main: '{scheme}://{host}/api/v4/users?username={namespace}',
    isBuildOnly: true,
    variant: 'user',
    pointers: ['/0/avatar_url'],
  },
  {
    key: 'namespace',
    main: '{scheme}://{host}/api/v4/groups/{namespace}',
    isBuildOnly: true,
    variant: 'group',
    pointers: ['/avatar_url'],
  },
])

export const gitlab = defineIconUrls(icons, { hosts })
