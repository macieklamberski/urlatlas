import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// An avatar carries a size token before its file name, and p8 is the largest. A user without a
// photo gets a silhouette under /nophoto/.
const icons = iconRows([
  { key: 'user', main: '{scheme}://s.gr-assets.com/assets/nophoto{/path*}', isPlaceholder: true },
  {
    key: 'user',
    main: '{scheme}://images.gr-assets.com/users/{stamp}p8/{file}',
    aliases: ['{scheme}://images.gr-assets.com/users/{stamp}p{size}/{file}'],
    checks: { stamp: digitsRegex },
  },
])

export const goodreads = defineIconUrls(icons)
