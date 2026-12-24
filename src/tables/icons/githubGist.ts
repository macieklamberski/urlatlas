import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const icons = iconRows([
  { key: 'user', main: '{scheme}://github.com/{username}.png' },
  // A user's starred and forked gists show the user's avatar.
  {
    key: 'starred',
    main: '{scheme}://github.com/{username}.png',
    isBuildOnly: true,
  },
  {
    key: 'forks',
    main: '{scheme}://github.com/{username}.png',
    isBuildOnly: true,
  },
  // The owner's feeds show the owner's image.
  { key: 'gists', main: '{scheme}://github.com/{username}.png', isBuildOnly: true },
])

export const githubGist = defineIconUrls(icons, {
  lenient: { hostWww: false },
})
