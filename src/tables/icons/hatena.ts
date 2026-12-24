import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// One Hatena ID names the account on Bookmark, Antenna, Fotolife and Blog. The CDN redirects a
// user without an icon, or an unknown name, to a generic image.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://cdn.profile-image.st-hatena.com/default_profile_images/{file}',
    isPlaceholder: true,
  },
  {
    key: 'user',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
  },
  // The owner's feeds and pages show the owner's image.
  {
    key: 'bookmarks',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'user-tag',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'antenna',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'group',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'photos',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'folder',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'tag',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'favorite',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'stars',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'star-friends',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'model',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'author',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{author}/profile_256x256.png',
    isBuildOnly: true,
  },
])

export const hatena = defineIconUrls(icons)
