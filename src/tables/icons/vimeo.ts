import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const defaultPortraitRegex = /^defaults-[\w-]+(?:\.[a-z]+)?$/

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
    key: 'likes',
    main: '{scheme}://vimeo.com/api/v2/{username}/info.json',
    isBuildOnly: true,
    pointers: ['/portrait_huge'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'appearances',
    main: '{scheme}://vimeo.com/api/v2/{username}/info.json',
    isBuildOnly: true,
    pointers: ['/portrait_huge'],
  },
  {
    key: 'videos',
    main: '{scheme}://vimeo.com/api/v2/{username}/info.json',
    isBuildOnly: true,
    pointers: ['/portrait_huge'],
  },
])

export const vimeo = defineIconUrls(icons)
