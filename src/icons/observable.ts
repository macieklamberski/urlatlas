import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://api.observablehq.com/user/@{owner}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
])

export const observable = defineIconUrls(icons)
