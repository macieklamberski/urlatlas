import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://api.observablehq.com/user/@{owner}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
  // A user's collection shows the user's avatar.
  {
    key: 'collection',
    main: '{scheme}://api.observablehq.com/user/@{owner}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'notebooks',
    main: '{scheme}://api.observablehq.com/user/@{owner}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
])

export const observable = defineIconUrls(icons)
