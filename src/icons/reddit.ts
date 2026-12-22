import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  // A subreddit's icon and a user's share the host and the path shape.
  { key: 'image', main: '{scheme}://styles.redditmedia.com{/path*}' },
])

/** @deprecated Reddit answers 403 to its about.json, so only a stored image URL still reads. */
export const reddit = defineIconUrls(icons)
