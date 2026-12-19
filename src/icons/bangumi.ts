import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// A user without an uploaded avatar gets icon.jpg in each size folder.
const icons = iconRows([
  { key: 'user', main: '{scheme}://lain.bgm.tv/pic/user/{size}/icon.jpg', isPlaceholder: true },
  {
    key: 'user',
    main: '{scheme}://api.bgm.tv/v0/users/{username}',
    isBuildOnly: true,
    pointers: ['/avatar/large'],
  },
])

export const bangumi = defineIconUrls(icons)
