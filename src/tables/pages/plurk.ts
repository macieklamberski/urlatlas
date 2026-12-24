import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['plurk.com', 'www.plurk.com'] }

// A post and a user read the same under the mobile `/m` prefix. A name carries no dot, so a dotted
// segment such as robots.txt is a file of the site.
// `/m` is the mobile site's home and `/p` or `/u` alone names no post or user, so each is a
// fixed row above the user row. Each answers the same with or without its trailing slash.
const pages = urlRows([
  {
    key: 'post',
    main: '{scheme}://plurk.com/p/{postId}{/tail*}',
    aliases: ['{scheme}://plurk.com/m/p/{postId}{/tail*}', '{scheme}://plurk.com/p/{postId}.xml'],
  },
  {
    key: 'user',
    main: '{scheme}://plurk.com/u/{username}{/tail*}',
    aliases: [
      '{scheme}://plurk.com/m/u/{username}{/tail*}',
      '{scheme}://plurk.com/m/{username}{/tail*}',
      '{scheme}://plurk.com/user/{username}.xml',
    ],
    checks: { username: dotlessRegex },
  },
  { key: 'app', main: '{scheme}://plurk.com/m', lenient: { trailingSlash: true } },
  { key: 'app', main: '{scheme}://plurk.com/p', lenient: { trailingSlash: true } },
  { key: 'app', main: '{scheme}://plurk.com/u', lenient: { trailingSlash: true } },
  {
    key: 'user',
    main: '{scheme}://plurk.com/{username}{/tail*}',
    aliases: ['{scheme}://plurk.com/{username}.xml'],
    checks: { username: dotlessRegex },
  },
])

export const plurk = definePageUrls(pages, { lenient: { textCase: true } })
