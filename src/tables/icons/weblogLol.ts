import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// The address is the blog's label under weblog.lol, and an unknown one answers 404.
const icons = iconRows([{ key: 'blog', main: '{scheme}://profiles.cache.lol/{address}/picture' }])

export const weblogLol = defineIconUrls(icons)
