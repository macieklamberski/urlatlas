import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

export const hosts = { exact: ['odysee.com', 'www.odysee.com'] }

// A colon ends a channel name, so `@alice:5:6` is no channel `alice:5`.
const nameRegex = /^[^/:]+$/
// A claim ID is hex, whole or cut to its first characters.
export const checks = { name: nameRegex, claimId: hexRegex }

const pages = urlRows([
  { key: 'channel', main: '{scheme}://odysee.com/@{name}:{claimId}{/tail*}' },
  { key: 'channel', main: '{scheme}://odysee.com/@{name}{/tail*}' },
])

export const odysee = definePageUrls(pages, { checks })
