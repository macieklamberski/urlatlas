import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const icons = iconRows([
  {
    key: 'channel',
    main: '{scheme}://content.api.nebula.app/content/{slug}/',
    isBuildOnly: true,
    pointers: ['/images/avatar/src'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'videos',
    main: '{scheme}://content.api.nebula.app/content/{slug}/',
    isBuildOnly: true,
    pointers: ['/images/avatar/src'],
  },
  {
    key: 'videos-plus',
    main: '{scheme}://content.api.nebula.app/content/{slug}/',
    isBuildOnly: true,
    pointers: ['/images/avatar/src'],
  },
])

export const nebula = defineIconUrls(icons)
