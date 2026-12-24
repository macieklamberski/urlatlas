import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordRegex } from '../../utils/urls.js'

// Every page under `/@{handle}` belongs to that podcast, and a remote actor's `@user@domain` has
// no feed here. Core prints the theme colors stylesheet in every page head, in the install's
// folder.
const pages = urlRows([
  {
    key: 'podcast',
    main: '{scheme}://{host}{/base*}/@{handle}{/tail*}',
    checks: { handle: wordRegex },
  },
  { key: 'colors', main: '{scheme}://{host}{/base*}/themes/colors' },
])

export const castopod = definePageUrls(pages, { lenient: { textCase: true } })
