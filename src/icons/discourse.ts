import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// The path repeats the forum's host, and any version redirects to the current avatar. An unknown
// user gets a generated image on the same URL.
const icons = iconRows([
  { key: 'user', main: '{scheme}://{host}{/base*}/user_avatar/{host}/{username}/240/1.png' },
])

export const discourse = defineIconUrls(icons)
