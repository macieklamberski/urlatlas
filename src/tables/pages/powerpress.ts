import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Each episode's play-in-new-window link opens `/?powerpress_pinw={episode}` in the site's folder.
const pages = urlRows([
  { key: 'player', main: '{scheme}://{host}{/base*}?powerpress_pinw={episode}' },
])

export const powerpress = definePageUrls(pages, { lenient: { textCase: true } })
