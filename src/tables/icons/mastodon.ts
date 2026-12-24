import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// An account without an avatar points at the same `missing.png` on every instance.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://{host}/avatars/original/missing.png',
    isPlaceholder: true,
  },
  {
    key: 'profile',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
  // An account's replies, media and tagged posts show the account's avatar.
  {
    key: 'replies',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
  {
    key: 'media',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
  {
    key: 'tagged',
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

export const mastodon = defineIconUrls(icons)
