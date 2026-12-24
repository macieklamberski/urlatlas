import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com'] }

// A user or playlist id is digits, and a word in its place answers 400 or 404.
export const checks = { userId: digitsRegex, playlistId: digitsRegex }

// A permalink holds only letters, digits, underscores and hyphens, so robots.txt is no user.
const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{host}/{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
])

export const soundcloud = definePageUrls(pages, { hosts, checks })
