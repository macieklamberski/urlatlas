import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// `avatars` lists one image per size, each a path on the instance.
const icons = iconRows([
  {
    key: 'channel',
    main: '{scheme}://{host}/api/v1/video-channels/{name}',
    isBuildOnly: true,
    pointers: ['/avatars'],
  },
  {
    key: 'account',
    main: '{scheme}://{host}/api/v1/accounts/{name}',
    isBuildOnly: true,
    pointers: ['/avatars'],
  },
  // A channel's avatar and an account's share the path.
  { key: 'image', main: '{scheme}://{host}/lazy-static/avatars/{file}' },
])

export const peertube = defineIconUrls(icons)
