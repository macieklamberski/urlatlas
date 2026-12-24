import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// The profile root always carries the user's avatar, while a shelf page does not. Every other
// page under a user reads as that user.
const pages = urlRows([
  {
    key: 'profile',
    main: '{scheme}://{host}{/base*}/user/{username}',
    lenient: { trailingSlash: true },
  },
  {
    key: 'shelf',
    main: '{scheme}://{host}{/base*}/user/{username}/books/{shelf}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/user/{username}/shelf/{shelf}{/tail*}'],
  },
  { key: 'user', main: '{scheme}://{host}{/base*}/user/{username}{/tail*}' },
])

export const bookwyrm = definePageUrls(pages, { lenient: { textCase: true } })
