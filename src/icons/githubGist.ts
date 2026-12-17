import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([{ key: 'user', main: '{scheme}://github.com/{username}.png' }])

export const githubGist = defineIconUrls(icons, {
  lenient: { hostWww: false },
})
