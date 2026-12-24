import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const icons = iconRows([
  {
    key: 'community',
    main: '{scheme}://{host}/api/v3/community?name={community}',
    isBuildOnly: true,
    pointers: ['/community_view/community/icon'],
  },
  {
    key: 'user',
    main: '{scheme}://{host}/api/v3/user?username={username}&limit=1',
    isBuildOnly: true,
    pointers: ['/person_view/person/avatar'],
  },
])

export const lemmy = defineIconUrls(icons)
