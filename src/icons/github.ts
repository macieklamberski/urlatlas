import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// An organization's discussions page names the organization `org`.
const icons = iconRows([
  { key: 'user', main: 'https://github.com/{owner}.png' },
  { key: 'discussions', main: 'https://github.com/{org}.png', isBuildOnly: true },
])

export const github = defineIconUrls(icons)
