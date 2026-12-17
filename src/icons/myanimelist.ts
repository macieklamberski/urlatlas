import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// A user without an avatar gets no image under this path.
// A profile without an uploaded image shows a question mark, at 23 and 50 pixels.
const icons = iconRows([
  { key: 'profile', main: '{scheme}://cdn.myanimelist.net/s/common/userimages/{image}{?s}' },
  {
    key: 'profile',
    main: '{scheme}://cdn.myanimelist.net/images/questionmark_{size}.gif',
    isPlaceholder: true,
  },
])

export const myanimelist = defineIconUrls(icons)
