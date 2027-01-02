import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// The folder names are BuddyPress's own. A site can rename each one, as `/groupes/`, and its pages
// then read as the home page.
const pages = urlRows([
  {
    key: 'member',
    main: '{scheme}://{host}{/base*}/members/{member}/',
    aliases: ['{scheme}://{host}{/base*}/members/{member}{/tail*}'],
  },
  {
    key: 'group',
    main: '{scheme}://{host}{/base*}/groups/{group}/',
    aliases: ['{scheme}://{host}{/base*}/groups/{group}{/tail*}'],
  },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const buddypress = definePageUrls(pages, { lenient: { textCase: true } })
