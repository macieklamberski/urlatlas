import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A user without an uploaded avatar gets icon.jpg in each size folder, behind a resize prefix for
// the medium and small sizes.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://lain.bgm.tv/pic/user/{size}/icon.jpg',
    aliases: ['{scheme}://lain.bgm.tv/r/{width}/pic/user/{size}/icon.jpg'],
    isPlaceholder: true,
  },
  // The API reads a username, and a uid only while the account has none, so the uid of a renamed
  // account, as /user/1 that redirects to /user/sai, answers 404.
  {
    key: 'user',
    main: '{scheme}://api.bgm.tv/v0/users/{username}',
    isBuildOnly: true,
    pointers: ['/avatar/large'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'collections',
    main: '{scheme}://api.bgm.tv/v0/users/{username}',
    isBuildOnly: true,
    pointers: ['/avatar/large'],
  },
  {
    key: 'timeline',
    main: '{scheme}://api.bgm.tv/v0/users/{username}',
    isBuildOnly: true,
    pointers: ['/avatar/large'],
  },
])

export const bangumi = defineIconUrls(icons)
