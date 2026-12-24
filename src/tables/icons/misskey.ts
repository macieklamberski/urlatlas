import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// An account without an uploaded avatar redirects to its identicon, which an instance with
// identicons off redirects to avatar.png. An unknown account redirects to user-unknown.png.
const icons = iconRows([
  { key: 'profile', main: '{scheme}://{host}/identicon/{acct}', isPlaceholder: true },
  { key: 'profile', main: '{scheme}://{host}/static-assets/avatar.png', isPlaceholder: true },
  { key: 'profile', main: '{scheme}://{host}/static-assets/user-unknown.png', isPlaceholder: true },
  // The route redirects to the avatar on the instance's media proxy.
  { key: 'profile', main: '{scheme}://{host}/avatar/@{username}' },
  // The owner's feeds show the owner's image.
  { key: 'posts', main: '{scheme}://{host}/avatar/@{username}', isBuildOnly: true },
])

export const misskey = defineIconUrls(icons)
