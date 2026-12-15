import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([{ key: 'project', main: 'https://a.fsdn.com/allura/p/{project}/icon' }])

export const sourceforge = defineIconUrls(icons)
