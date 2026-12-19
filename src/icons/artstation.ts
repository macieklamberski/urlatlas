import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// The API answers 403 to a client its Cloudflare check stops.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://www.artstation.com/users/{username}.json',
    isBuildOnly: true,
    pointers: ['/large_avatar_url'],
  },
])

export const artstation = defineIconUrls(icons)
