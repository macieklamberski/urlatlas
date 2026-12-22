import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// A user without an uploaded image gets a preset image or a stock `default_profile` image.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://assets.st-note.com/poc-image/manual/preset_user_image/production/{file}',
    aliases: [
      '{scheme}://assets.st-note.com/poc-image/manual/preset_user_image/production/{file}{?fit,format,quality,width}',
    ],
    isPlaceholder: true,
  },
  {
    key: 'user',
    main: '{scheme}://d2l930y2yx77uc.cloudfront.net/assets/default/default_profile_{file}',
    isPlaceholder: true,
  },
  {
    key: 'user',
    main: '{scheme}://note.com/api/v2/creators/{username}',
    isBuildOnly: true,
    pointers: ['/data/profileImageUrl'],
  },
  // A user's magazine shows the user's image.
  {
    key: 'magazine',
    main: '{scheme}://note.com/api/v2/creators/{username}',
    isBuildOnly: true,
    pointers: ['/data/profileImageUrl'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'blog',
    main: '{scheme}://note.com/api/v2/creators/{username}',
    isBuildOnly: true,
    pointers: ['/data/profileImageUrl'],
  },
])

export const note = defineIconUrls(icons)
