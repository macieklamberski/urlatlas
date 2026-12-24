import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'
import { hexRegex } from '../../utils/urls.js'

// A user who never uploaded an avatar is served default_avi.jpg. An instance that names its static
// files by their content serves the same file under a hash of it, the same hash on every instance.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://{host}{/base*}/images/default_avi.jpg',
    aliases: ['{scheme}://{host}{/base*}/images/default_avi.{hash}.jpg'],
    isPlaceholder: true,
  },
  {
    key: 'profile',
    main: '{scheme}://{host}{/base*}/user/{username}.json',
    isBuildOnly: true,
    pointers: ['/icon/url'],
  },
  // A shelf and a user's other pages show the profile's avatar.
  {
    key: 'shelf',
    main: '{scheme}://{host}{/base*}/user/{username}.json',
    isBuildOnly: true,
    pointers: ['/icon/url'],
  },
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/user/{username}.json',
    isBuildOnly: true,
    pointers: ['/icon/url'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'activity',
    main: '{scheme}://{host}{/base*}/user/{username}.json',
    isBuildOnly: true,
    pointers: ['/icon/url'],
  },
  {
    key: 'reviews',
    main: '{scheme}://{host}{/base*}/user/{username}.json',
    isBuildOnly: true,
    pointers: ['/icon/url'],
  },
  {
    key: 'quotes',
    main: '{scheme}://{host}{/base*}/user/{username}.json',
    isBuildOnly: true,
    pointers: ['/icon/url'],
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/user/{username}.json',
    isBuildOnly: true,
    pointers: ['/icon/url'],
  },
])

export const bookwyrm = defineIconUrls(icons, {
  checks: { hash: hexRegex },
})
