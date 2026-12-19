import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// An account without a photo redirects to the node's person-300.jpg.
const icons = iconRows([
  { key: 'profile', main: '{scheme}://{host}/images/person-{size}.jpg', isPlaceholder: true },
  { key: 'profile', main: '{scheme}://{host}/photo/profile/{username}' },
])

export const friendica = defineIconUrls(icons)
