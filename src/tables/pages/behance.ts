import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['behance.net', 'www.behance.net'] }

// A site route reads as the home page before a user of its name does: a search page shares the tab
// names, as /search/projects. A profile tab names its user, and every other page reads as the
// home page. Each feed URL reads as the page of what it follows.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://www.behance.net/galleries',
    aliases: [
      '{scheme}://www.behance.net/search',
      '{scheme}://www.behance.net/search/{section}',
      '{scheme}://www.behance.net/feeds/projects',
    ],
  },
  {
    key: 'profile',
    main: '{scheme}://www.behance.net/{username}',
    aliases: [
      '{scheme}://www.behance.net/{username}/analytics',
      '{scheme}://www.behance.net/{username}/appreciated',
      '{scheme}://www.behance.net/{username}/followers',
      '{scheme}://www.behance.net/{username}/following',
      '{scheme}://www.behance.net/{username}/info',
      '{scheme}://www.behance.net/{username}/moodboards',
      '{scheme}://www.behance.net/{username}/projects',
      '{scheme}://www.behance.net/{username}/resume',
      '{scheme}://www.behance.net/{username}/services',
      '{scheme}://www.behance.net/feeds/user?username={username}',
    ],
    checks: { username: wordOrHyphenRegex },
  },
  { key: 'home', main: '{scheme}://www.behance.net{/tail*}' },
])

export const behance = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
