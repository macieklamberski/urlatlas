import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['letterboxd.com', 'www.letterboxd.com'] }

// A member name holds no dot, so a dotted segment such as robots.txt is a file of the site.
export const checks = { username: dotlessRegex }

const pages = urlRows([
  { key: 'journal', main: '{scheme}://letterboxd.com/journal{/tail*}' },
  { key: 'member', main: '{scheme}://letterboxd.com/{username}{/tail*}' },
  // A films page reads as its member's page, and carries the member's avatar.
  { key: 'films', main: '{scheme}://letterboxd.com/{username}/films/', isBuildOnly: true },
])

export const letterboxd = definePageUrls(pages, { checks, lenient: { textCase: true } })
