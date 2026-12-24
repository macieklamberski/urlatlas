import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A profile page names a user or an organization alike. An organization's name answers 404 from
// the users API, and the organizations API has it.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://dev.to/api/users/by_username?url={owner}',
    isBuildOnly: true,
    variant: 'user',
    pointers: ['/profile_image'],
  },
  {
    key: 'profile',
    main: '{scheme}://dev.to/api/organizations/{owner}',
    isBuildOnly: true,
    variant: 'organization',
    pointers: ['/profile_image'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'posts',
    main: '{scheme}://dev.to/api/users/by_username?url={owner}',
    isBuildOnly: true,
    variant: 'user',
    pointers: ['/profile_image'],
  },
  {
    key: 'posts',
    main: '{scheme}://dev.to/api/organizations/{owner}',
    isBuildOnly: true,
    variant: 'organization',
    pointers: ['/profile_image'],
  },
])

export const devto = defineIconUrls(icons)
