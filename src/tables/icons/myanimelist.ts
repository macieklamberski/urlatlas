import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A user without an avatar gets no image under this path, and a profile without one shows no
// image. Older pages show a question mark, at 23 and 50 pixels.
const icons = iconRows([
  { key: 'profile', main: '{scheme}://cdn.myanimelist.net/s/common/userimages/{image}{?s}' },
  {
    key: 'profile',
    main: '{scheme}://cdn.myanimelist.net/images/questionmark_{size}.gif',
    isPlaceholder: true,
  },
])

export const myanimelist = defineIconUrls(icons)
