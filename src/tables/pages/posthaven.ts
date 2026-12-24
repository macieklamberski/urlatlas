import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['posthaven.com'] }

// A feed URL names the tag its feed is built from.
const pages = urlRows([
  {
    key: 'tag',
    main: '{scheme}://{host}/tag/{tag}{/tail*}',
    aliases: ['{scheme}://{host}/tag/{tag}.atom'],
  },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const posthaven = definePageUrls(pages, { hosts, lenient: { textCase: true } })
