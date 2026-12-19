import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const nodeDefaultRegex = /^node_default_\w+\.png$/

// A node without an avatar gets node_default_large.png, as a path relative to the API's host.
const icons = iconRows([
  {
    key: 'node',
    main: '{scheme}://www.v2ex.com/static/img/{file}',
    isPlaceholder: true,
    checks: { file: nodeDefaultRegex },
  },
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
