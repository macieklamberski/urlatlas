import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'
import { slashlessRegex } from '../../utils/urls.js'
import { hosts } from '../pages/gitlab.js'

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
  // A user page and a group page name the namespace the API rows take. A nested group needs an
  // encoded slash the template cannot write, so the group row builds a top-level group only.
  {
    key: 'user',
    main: '{scheme}://{host}/api/v4/users?username={user}',
    isBuildOnly: true,
    pointers: ['/0/avatar_url'],
  },
  {
    key: 'group',
    main: '{scheme}://{host}/api/v4/groups/{group}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'group-issues',
    main: '{scheme}://{host}/api/v4/groups/{group}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
  {
    key: 'group-merge-requests',
    main: '{scheme}://{host}/api/v4/groups/{group}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
])

export const gitlab = defineIconUrls(icons, { hosts, checks: { group: slashlessRegex } })
