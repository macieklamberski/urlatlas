import { hosts } from '../platforms/gitea.js'
import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([{ key: 'user', main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512' }])

export const gitea = defineIconUrls(icons, { hosts })
