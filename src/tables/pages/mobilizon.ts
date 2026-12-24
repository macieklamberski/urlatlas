import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Every page outside a group is the instance's.
const pages = urlRows([
  { key: 'group', main: '{scheme}://{host}/@{group}{/tail*}' },
  { key: 'instance', main: '{scheme}://{host}{/tail*}' },
])

export const mobilizon = definePageUrls(pages)
