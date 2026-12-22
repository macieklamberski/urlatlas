import { hosts } from '../pages/gitea.js'
import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  { key: 'user', main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512' },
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
