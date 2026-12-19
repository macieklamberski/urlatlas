import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  {
    key: 'member',
    main: '{scheme}://www.v2ex.com/api/members/show.json?username={username}',
    isBuildOnly: true,
    pointers: ['/avatar_large'],
  },
  {
    key: 'node',
    main: '{scheme}://www.v2ex.com/api/nodes/show.json?name={node}',
    isBuildOnly: true,
    pointers: ['/avatar_large'],
  },
])

export const v2ex = defineIconUrls(icons)
