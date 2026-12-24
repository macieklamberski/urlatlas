import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A feed URL, as `/@alice.atom`, names its profile too. A remote handle, `@user@host.tld`, holds
// dots, so only the feed suffixes are cut.
const pages = urlRows([
  {
    key: 'profile',
    main: '{scheme}://{host}/@{username}{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}.atom{/tail*}',
      '{scheme}://{host}/@{username}.rss{/tail*}',
      '{scheme}://{host}/@{username}.json{/tail*}',
    ],
  },
])

export const misskey = definePageUrls(pages, { lenient: { textCase: true } })
