import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// The API takes a site's full host as `site`, a meta site's included.
const icons = iconRows([
  {
    key: 'user',
    main: 'https://api.stackexchange.com/2.3/users/{userId}?site={site}',
    isBuildOnly: true,
    pointers: ['/items/0/profile_image'],
  },
])

export const stackExchange = defineIconUrls(icons)
