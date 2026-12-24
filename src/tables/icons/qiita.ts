import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://qiita.com/api/v2/users/{username}',
    isBuildOnly: true,
    pointers: ['/profile_image_url'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'posts',
    main: '{scheme}://qiita.com/api/v2/users/{username}',
    isBuildOnly: true,
    pointers: ['/profile_image_url'],
  },
])

export const qiita = defineIconUrls(icons)
