import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const icons = iconRows([
  { key: 'user', main: '{scheme}://lobste.rs/avatars/{username}-100.png' },
  // The owner's feeds show the owner's image.
  {
    key: 'user-stories',
    main: '{scheme}://lobste.rs/avatars/{username}-100.png',
    isBuildOnly: true,
  },
])

export const lobsters = defineIconUrls(icons)
