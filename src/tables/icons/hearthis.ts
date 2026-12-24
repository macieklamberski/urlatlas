import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A profile without an avatar gets a stock image under uploads/dummy/user/.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://img.hearthis.at{/shard*}/_/uploads/dummy/user/{file}',
    isPlaceholder: true,
  },
  {
    key: 'profile',
    main: '{scheme}://api-v2.hearthis.at/{username}/',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'tracks',
    main: '{scheme}://api-v2.hearthis.at/{username}/',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
  {
    key: 'track-list',
    main: '{scheme}://api-v2.hearthis.at/{username}/',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
])

export const hearthis = defineIconUrls(icons)
