import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A user without an avatar gets one of the numbered generic pictures.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://assets.habr.com{/release*}/img/avatars/{number}.png',
    isPlaceholder: true,
  },
  // The API gives the image scheme-relative, as `//habrastorage.org/…`, and null for a user or a
  // company without one.
  {
    key: 'user',
    main: '{scheme}://habr.com/kek/v2/users/{username}/card',
    isBuildOnly: true,
    pointers: ['/avatarUrl'],
  },
  {
    key: 'company',
    main: '{scheme}://habr.com/kek/v2/companies/{company}/card',
    isBuildOnly: true,
    pointers: ['/imageUrl'],
  },
  {
    key: 'hub',
    main: '{scheme}://habr.com/kek/v2/hubs/{hub}/profile',
    isBuildOnly: true,
    pointers: ['/imageUrl'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'hub-posts',
    main: '{scheme}://habr.com/kek/v2/hubs/{hub}/profile',
    isBuildOnly: true,
    pointers: ['/imageUrl'],
  },
])

export const habr = defineIconUrls(icons)
