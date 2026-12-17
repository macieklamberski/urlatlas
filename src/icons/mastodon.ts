import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

export const mastodon = defineIconUrls(icons)
