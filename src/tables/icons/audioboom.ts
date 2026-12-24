import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const icons = iconRows([
  {
    key: 'playlist',
    main: '{scheme}://api.audioboom.com/playlists/{playlistId}',
    isBuildOnly: true,
    pointers: ['/body/playlist/image'],
  },
  {
    key: 'channel',
    main: '{scheme}://api.audioboom.com/channels/{channelId}',
    isBuildOnly: true,
    pointers: ['/body/channel/urls/logo_image/original'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'podcast',
    main: '{scheme}://api.audioboom.com/channels/{channelId}',
    isBuildOnly: true,
    pointers: ['/body/channel/urls/logo_image/original'],
  },
])

export const audioboom = defineIconUrls(icons)
