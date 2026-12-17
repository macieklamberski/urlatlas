import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  { key: 'blog', main: '{scheme}://api.tumblr.com/v2/blog/{blog}/avatar/512' },
])

export const tumblr = defineIconUrls(icons)
