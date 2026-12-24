import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A site can turn the users route off, and then answers 404, as every wordpress.com site does.
const icons = iconRows([
  {
    key: 'author',
    main: '{scheme}://{host}{/base*}/wp-json/wp/v2/users?slug={author}',
    isBuildOnly: true,
    pointers: ['/0/avatar_urls/96'],
  },
])

export const wordpress = defineIconUrls(icons)
