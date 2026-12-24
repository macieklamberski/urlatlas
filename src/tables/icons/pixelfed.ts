import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// An account without an uploaded avatar carries default.jpg or default.png.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/avatars/default.{extension}',
    isPlaceholder: true,
  },
  {
    key: 'user',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'posts',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

export const pixelfed = defineIconUrls(icons)
