import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A profile sits under `/profile/`, `/u/` or `/~` at the site's root.
const pages = urlRows([
  { key: 'profile', main: '{scheme}://{host}/profile/{username}{/tail*}' },
  { key: 'profile', main: '{scheme}://{host}/u/{username}{/tail*}' },
  { key: 'profile', main: '{scheme}://{host}/~{username}{/tail*}' },
])

export const friendica = definePageUrls(pages, { lenient: { textCase: true } })
