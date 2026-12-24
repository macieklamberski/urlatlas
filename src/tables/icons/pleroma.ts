import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// An account without an uploaded avatar gets the instance's avi.png.
const icons = iconRows([
  { key: 'profile', main: '{scheme}://{host}/images/avi.png', isPlaceholder: true },
  // The route takes a nickname or the account id a page carries, and answers 404
  // for a `user@host` value.
  {
    key: 'profile',
    main: '{scheme}://{host}/api/v1/accounts/{username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'posts',
    main: '{scheme}://{host}/api/v1/accounts/{username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

export const pleroma = defineIconUrls(icons)
