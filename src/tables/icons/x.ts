import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// An avatar's suffix names its size: `_normal` is 48 by 48 pixels and `_400x400` the largest.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://pbs.twimg.com/profile_images/{id}/{name}_400x400.{extension}',
    aliases: ['{scheme}://pbs.twimg.com/profile_images/{id}/{name}_normal.{extension}'],
  },
])

export const x = defineIconUrls(icons)
