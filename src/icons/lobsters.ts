import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([{ key: 'user', main: '{scheme}://lobste.rs/avatars/{username}-100.png' }])

export const lobsters = defineIconUrls(icons)
