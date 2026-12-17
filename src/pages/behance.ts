import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

export const hosts = { exact: ['behance.net', 'www.behance.net'] }

// A site route reads as the home page before a user of its name does: a search page shares the tab
// names, as /search/projects. A profile tab names its user, and every other page reads as the
// home page.
const pages = urlRows([
  {
    key: 'home',
    main: 'https://www.behance.net/galleries',
    aliases: ['https://www.behance.net/search', 'https://www.behance.net/search/{section}'],
  },
  {
    key: 'profile',
    main: 'https://www.behance.net/{username}',
    aliases: [
      'https://www.behance.net/{username}/analytics',
      'https://www.behance.net/{username}/appreciated',
      'https://www.behance.net/{username}/followers',
      'https://www.behance.net/{username}/following',
      'https://www.behance.net/{username}/info',
      'https://www.behance.net/{username}/moodboards',
      'https://www.behance.net/{username}/projects',
      'https://www.behance.net/{username}/resume',
      'https://www.behance.net/{username}/services',
    ],
    checks: { username: wordOrHyphenRegex },
  },
  { key: 'home', main: 'https://www.behance.net{/tail*}' },
])

export const behance = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
