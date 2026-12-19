import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://api-v2.hearthis.at/{username}/',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
])

export const hearthis = defineIconUrls(icons)
