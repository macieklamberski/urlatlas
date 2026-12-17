import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([{ key: 'blog', main: '{scheme}://micro.blog/{username}/avatar.jpg' }])

export const microblog = defineIconUrls(icons)
