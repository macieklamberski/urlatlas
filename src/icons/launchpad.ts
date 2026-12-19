import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// Each route redirects to the image on launchpadlibrarian.net, and answers 404 for an unknown
// name. The API answers 403 to a browser user agent.
const icons = iconRows([
  { key: 'person', main: '{scheme}://api.launchpad.net/devel/~{username}/mugshot' },
  { key: 'project', main: '{scheme}://api.launchpad.net/devel/{project}/logo' },
])

export const launchpad = defineIconUrls(icons)
