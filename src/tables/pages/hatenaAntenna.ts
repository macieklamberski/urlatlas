import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['a.hatena.ne.jp'] }

// A Hatena ID starts with a letter, and goes on in letters, digits, underscores and hyphens.
const usernameRegex = /^[a-zA-Z][\w-]*$/

export const checks = { username: usernameRegex }

// The simple view, the feed, the OPML and the paged views are pages of the whole antenna. A page
// of one group names it in `gid`.
const pages = urlRows([
  { key: 'group', main: '{scheme}://a.hatena.ne.jp/{username}{/tail*}?gid={groupId}' },
  { key: 'antenna', main: '{scheme}://a.hatena.ne.jp/{username}{/tail*}' },
])

export const hatenaAntenna = definePageUrls(pages, { checks, lenient: { textCase: true } })
