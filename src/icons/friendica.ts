import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([{ key: 'profile', main: '{scheme}://{host}/photo/profile/{username}' }])

export const friendica = defineIconUrls(icons)
