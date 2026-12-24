import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A channel sits under `/channel/`, `/feed/`, `/profile/` or `/@` at the site's root.
const pages = urlRows([
  {
    key: 'channel',
    main: '{scheme}://{host}{/base*}/channel/{channel}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/feed/{channel}{/tail*}'],
  },
  { key: 'channel', main: '{scheme}://{host}{/base*}/profile/{channel}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}{/base*}/@{channel}{/tail*}' },
])

export const hubzilla = definePageUrls(pages, { lenient: { textCase: true } })
