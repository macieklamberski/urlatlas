import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['captivate.fm'] }

// The feed host serves every show by path, and the feed of a network of shows under `n`.
const pages = urlRows([
  { key: 'network', main: '{scheme}://feeds.captivate.fm/n/{network}{/tail*}' },
  {
    key: 'show',
    main: '{scheme}://{slug}.captivate.fm{/tail*}',
    aliases: ['{scheme}://feeds.captivate.fm/{slug}{/tail*}'],
  },
])

export const captivate = definePageUrls(pages, { hosts })
