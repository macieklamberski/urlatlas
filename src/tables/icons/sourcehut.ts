import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// meta.sr.ht stores a user's avatar on its S3 host under a content hash, and a user without one
// gets no image on the page.
const icons = iconRows([{ key: 'user', main: '{scheme}://s3.sr.ht/meta.sr.ht/avatars/{avatar}' }])

export const sourcehut = defineIconUrls(icons)
