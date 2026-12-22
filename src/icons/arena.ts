import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// The API gives the `small_` and `medium_` renditions of an avatar, and the same path serves
// `large_`. An
// avatar URL ends in a bare cache key, as `?1496713662`, which `{+file}` keeps as written.
// A profile without an avatar shows the site's share image, which a channel shows too.
const icons = iconRows([
  { key: 'image', main: '{scheme}://www.are.na/og-image.png', isPlaceholder: true },
  {
    key: 'channel',
    main: '{scheme}://api.are.na/v2/channels/{channel}?per=1',
    isBuildOnly: true,
    pointers: ['/user/avatar_image/display'],
  },
  {
    key: 'profile',
    main: '{scheme}://static.avatars.are.na/{id}/large_{+file}',
    aliases: [
      '{scheme}://static.avatars.are.na/{id}/medium_{+file}',
      '{scheme}://static.avatars.are.na/{id}/small_{+file}',
    ],
  },
])

export const arena = defineIconUrls(icons)
