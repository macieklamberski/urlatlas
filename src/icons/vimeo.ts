import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const defaultPortraitRegex = /^defaults-[\w-]+$/

const icons = iconRows([
  // A user without a portrait gets a generic one, as defaults-blue-v2_300x300.
  {
    key: 'user',
    main: '{scheme}://i.vimeocdn.com/portrait/{portrait}',
    isPlaceholder: true,
    checks: { portrait: defaultPortraitRegex },
  },
  {
    key: 'user',
    main: '{scheme}://vimeo.com/api/v2/{username}/info.json',
    isBuildOnly: true,
    pointers: ['/portrait_huge'],
  },
  {
    key: 'group',
    main: '{scheme}://vimeo.com/api/v2/group/{group}/info.json',
    isBuildOnly: true,
    pointers: ['/logo'],
  },
  {
    key: 'channel',
    main: '{scheme}://vimeo.com/api/v2/channel/{channel}/info.json',
    isBuildOnly: true,
    pointers: ['/logo'],
  },
])

export const vimeo = defineIconUrls(icons)
