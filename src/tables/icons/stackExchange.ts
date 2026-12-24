import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// The API takes the page's full host as `site`, a meta site's included.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://api.stackexchange.com/2.3/users/{userId}?site={host}',
    isBuildOnly: true,
    pointers: ['/items/0/profile_image'],
  },
])

export const stackExchange = defineIconUrls(icons)
