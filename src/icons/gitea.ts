import { hosts } from '../pages/gitea.js'
import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// A repository without an avatar of its own gives an empty `avatar_url`, beside its owner's.
const icons = iconRows([
  { key: 'user', main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512' },
  {
    key: 'repo',
    main: '{scheme}://{host}{/base*}/api/v1/repos/{owner}/{repo}',
    isBuildOnly: true,
    pointers: ['/avatar_url', '/owner/avatar_url'],
  },
  // The owner's feeds show the owner's image.
  { key: 'activity', main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512', isBuildOnly: true },
  { key: 'releases', main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512', isBuildOnly: true },
  { key: 'tags', main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512', isBuildOnly: true },
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512',
    isBuildOnly: true,
  },
  {
    key: 'file-history',
    main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512',
    isBuildOnly: true,
  },
])

export const gitea = defineIconUrls(icons, { hosts })
