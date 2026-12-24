import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A resized avatar carries its crop box in the file name.
// A member without an avatar shows the default avatar, its file named by size and build hash, as
// `avatar48-DSi8lXxI.png`.
const icons = iconRows([
  {
    key: 'member',
    main: '{scheme}://s.ltrbxd.com/static/img/avatar{size}-{hash}.png',
    isPlaceholder: true,
  },
  {
    key: 'member',
    main: '{scheme}://a.ltrbxd.com/resized/{+path}-0-1000-0-1000-crop.{extension}{?v}',
    aliases: ['{scheme}://a.ltrbxd.com/resized/{+path}-0-{width}-0-{height}-crop.{extension}{?v}'],
  },
])

export const letterboxd = defineIconUrls(icons)
