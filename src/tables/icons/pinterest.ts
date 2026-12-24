import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A user without an avatar gets a generic image.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://s.pinimg.com/images/user/default_{size}.png',
    isPlaceholder: true,
  },
])

export const pinterest = defineIconUrls(icons)
