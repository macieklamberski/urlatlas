import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  {
    key: 'show',
    main: '{scheme}://api.spreaker.com/v2/shows/{showId}',
    isBuildOnly: true,
    pointers: ['/response/show/image_original_url'],
  },
  // Only a user's podcast feed carries the user id.
  {
    key: 'podcast',
    main: '{scheme}://api.spreaker.com/v2/users/{userId}',
    isBuildOnly: true,
    pointers: ['/response/user/image_original_url'],
  },
])

export const spreaker = defineIconUrls(icons)
