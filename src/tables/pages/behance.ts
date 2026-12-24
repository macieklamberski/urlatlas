import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['behance.net', 'www.behance.net'] }

// A page under a profile reads as the profile. A search, a project, its player and a feed of no
// user sit under fixed routes, so they read as the home page above that row. Each feed URL reads as
// the page of what it follows.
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
    aliases: ['{scheme}://www.behance.net/feeds/user?username={username}'],
    checks: { username: wordOrHyphenRegex },
  },
  { key: 'home', main: '{scheme}://www.behance.net/galleries{/tail*}' },
  { key: 'home', main: '{scheme}://www.behance.net/search{/tail*}' },
  { key: 'home', main: '{scheme}://www.behance.net/feeds{/tail*}' },
  { key: 'home', main: '{scheme}://www.behance.net/gallery{/tail*}' },
  { key: 'home', main: '{scheme}://www.behance.net/embed{/tail*}' },
  {
    key: 'profile',
    main: '{scheme}://www.behance.net/{username}',
    aliases: ['{scheme}://www.behance.net/{username}{/tail*}'],
    checks: { username: wordOrHyphenRegex },
  },
  { key: 'home', main: '{scheme}://www.behance.net{/tail*}' },
])

export const behance = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
