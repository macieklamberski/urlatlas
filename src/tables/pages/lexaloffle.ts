import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['www.lexaloffle.com', 'lexaloffle.com'] }

export const checks = { userId: digitsRegex }

// A thread page names no user in its URL.
const pages = urlRows([
  { key: 'user', main: '{scheme}://www.lexaloffle.com/bbs/?uid={userId}' },
  { key: 'home', main: '{scheme}://www.lexaloffle.com{/tail*}' },
])

export const lexaloffle = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
