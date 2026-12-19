import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// An account without a picture redirects to person2x.png, and an unknown account, or a name in
// another letter case, to person2.png. An unknown collection redirects to notfound.png.
const icons = iconRows([
  { key: 'account', main: '{scheme}://archive.org/images/person2x.png', isPlaceholder: true },
  { key: 'account', main: '{scheme}://archive.org/images/person2.png', isPlaceholder: true },
  { key: 'collection', main: '{scheme}://archive.org/images/notfound.png', isPlaceholder: true },
  { key: 'account', main: '{scheme}://archive.org/services/img/@{user}' },
  { key: 'collection', main: '{scheme}://archive.org/services/img/{collection}' },
])

export const internetArchive = defineIconUrls(icons)
