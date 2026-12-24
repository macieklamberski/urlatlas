import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['wildapricot.org'] }

// A module page sits under its path, and a blog on the home page at the root.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://{host}',
    aliases: ['{scheme}://{host}/RSS'],
  },
  {
    key: 'module',
    main: '{scheme}://{host}{/path*}',
    aliases: [
      '{scheme}://{host}{/path*}/RSS',
      '{scheme}://{host}{/path*}/BlogPost/{id}/RSS',
      '{scheme}://{host}{/path*}/EventModule/{id}/RSS',
    ],
  },
])

export const wildApricot = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
