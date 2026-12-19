import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// The lookup answers a podcast's id with its cover art, served as text/javascript.
const icons = iconRows([
  {
    key: 'podcast',
    main: '{scheme}://itunes.apple.com/lookup?id={id}',
    isBuildOnly: true,
    pointers: ['/results/0/artworkUrl600'],
  },
])

export const applePodcasts = defineIconUrls(icons)
