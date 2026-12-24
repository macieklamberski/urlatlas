import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor={handle}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'posts',
    main: '{scheme}://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor={handle}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

export const bluesky = defineIconUrls(icons)
